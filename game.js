/**
 * "You look delicious!" — Game Engine
 * Handles turns, movement, AI, giant rabbit elimination, scoring, and Web Audio sound effects.
 */

(function () {
    const cfg = getConfig();
    applyBranding();

    let matchConfig = null;
    try {
        const stored = localStorage.getItem(MATCH_STORAGE_KEY);
        if (stored) matchConfig = JSON.parse(stored);
    } catch (e) {
        matchConfig = null;
    }

    if (!matchConfig || !Array.isArray(matchConfig.players) || matchConfig.players.length === 0) {
        matchConfig = {
            mode: "ai",
            categories: Object.keys(QUESTION_BANK),
            players: [
                { id: "p1", name: "Player 1", avatar: "🤠", isAI: false },
                { id: "ai", name: "Desert Bot", avatar: "🤖", isAI: true }
            ]
        };
    }

    // ---------- Sound Effects (Web Audio API) ----------
    let soundEnabled = !!cfg.ENABLE_SOUND;
    let audioCtx = null;

    function ensureAudio() {
        if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => {});
        }
    }

    function playTone(freq, duration, type = "sine", gainVal = 0.12) {
        if (!soundEnabled) return;
        ensureAudio();
        if (!audioCtx) return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    function sfxCorrect() {
        playTone(523, 0.12, "triangle", 0.15);
        setTimeout(() => playTone(659, 0.14, "triangle", 0.15), 110);
        setTimeout(() => playTone(784, 0.22, "triangle", 0.15), 220);
    }

    function sfxWrong() {
        playTone(240, 0.18, "sawtooth", 0.1);
        setTimeout(() => playTone(185, 0.26, "sawtooth", 0.1), 150);
    }

    function sfxRabbit() {
        playTone(130, 0.22, "square", 0.12);
        setTimeout(() => playTone(100, 0.3, "square", 0.12), 180);
    }

    function sfxEaten() {
        playTone(300, 0.12, "sawtooth", 0.14);
        setTimeout(() => playTone(200, 0.18, "sawtooth", 0.14), 100);
        setTimeout(() => playTone(120, 0.35, "sawtooth", 0.14), 220);
    }

    function sfxVictory() {
        [523, 659, 784, 1046].forEach((f, idx) => {
            setTimeout(() => playTone(f, 0.24, "triangle", 0.15), idx * 130);
        });
    }

    // ---------- DOM References ----------
    const roundIndicator = document.getElementById("round-indicator");
    const turnIndicator = document.getElementById("turn-indicator");
    const muteBtn = document.getElementById("mute-btn");
    const questionCategory = document.getElementById("question-category");
    const rabbitDistance = document.getElementById("rabbit-distance");
    const questionText = document.getElementById("question-text");
    const answersContainer = document.getElementById("answers-container");
    const feedbackBox = document.getElementById("feedback-box");
    const trackLanes = document.getElementById("track-lanes");
    const scoreboardBody = document.getElementById("scoreboard-body");
    const gameoverModal = document.getElementById("gameover-modal");
    const gameoverEmoji = document.getElementById("gameover-emoji");
    const gameoverTitle = document.getElementById("gameover-title");
    const gameoverMessage = document.getElementById("gameover-message");
    const gameoverRanking = document.getElementById("gameover-ranking");
    const playAgainBtn = document.getElementById("play-again-btn");

    let state = {};
    let questionPool = [];
    let isLocked = false;

    function buildQuestionPool() {
        const pool = [];
        matchConfig.categories.forEach((cat) => {
            if (Array.isArray(QUESTION_BANK[cat])) {
                QUESTION_BANK[cat].forEach((q) => {
                    pool.push(Object.assign({ category: cat }, q));
                });
            }
        });
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        return pool;
    }

    function nextQuestion() {
        if (questionPool.length === 0) questionPool = buildQuestionPool();
        return questionPool.pop();
    }

    function initGame() {
        questionPool = buildQuestionPool();
        isLocked = false;
        state = {
            round: 1,
            turnIndex: 0,
            rabbitPos: Math.max(0, Number(cfg.RABBIT_START_SPACE) || 0),
            trackLength: Math.max(5, Number(cfg.TRACK_LENGTH) || 10),
            currentQuestion: null,
            gameOver: false,
            winner: null,
            players: matchConfig.players.map((p) => ({
                id: p.id,
                name: p.name,
                avatar: p.avatar,
                isAI: !!p.isAI,
                position: Math.max(0, Number(cfg.PLAYER_START_SPACE) || 2),
                correct: 0,
                incorrect: 0,
                status: "Racing"
            }))
        };

        gameoverModal.classList.add("hidden");
        hideFeedback();
        renderAll();
        startTurn();
    }

    function renderTrack(hopPlayerId = null, rabbitStomp = false) {
        trackLanes.innerHTML = "";
        const totalCols = state.trackLength + 1;

        const createCells = () => {
            const cells = document.createElement("div");
            cells.className = "lane-cells";
            cells.style.gridTemplateColumns = `repeat(${totalCols}, 1fr)`;
            for (let i = 0; i < totalCols; i++) {
                const c = document.createElement("div");
                c.className = "lane-cell" + (i === state.trackLength ? " finish-cell" : "");
                c.textContent = i === state.trackLength ? "🏁" : i;
                cells.appendChild(c);
            }
            return cells;
        };

        const calcLeftPercent = (pos) => {
            const clamped = Math.max(0, Math.min(state.trackLength, pos));
            return ((clamped + 0.5) / totalCols) * 100;
        };

        state.players.forEach((p) => {
            const lane = document.createElement("div");
            lane.className = "lane";

            const label = document.createElement("span");
            label.className = "lane-label";
            label.textContent = p.name;
            lane.appendChild(label);
            lane.appendChild(createCells());

            const token = document.createElement("div");
            const isCurrent = !state.gameOver && state.players[state.turnIndex] && state.players[state.turnIndex].id === p.id;
            token.className = "racer-token" +
                (p.status === "Eaten" ? " eaten" : "") +
                (isCurrent ? " active-turn" : "") +
                (hopPlayerId === p.id ? " hop" : "");
            token.style.left = `${calcLeftPercent(p.position)}%`;
            token.innerHTML = `<span>${p.avatar}</span><span>🐪</span>`;
            lane.appendChild(token);

            if (hopPlayerId === p.id) {
                const dust = document.createElement("div");
                dust.className = "dust-puff";
                dust.style.left = `${Math.max(2, calcLeftPercent(p.position) - 4)}%`;
                dust.style.top = "62%";
                lane.appendChild(dust);
            }
            trackLanes.appendChild(lane);
        });

        const rLane = document.createElement("div");
        rLane.className = "lane rabbit-lane";
        const rLabel = document.createElement("span");
        rLabel.className = "lane-label";
        rLabel.textContent = "Giant Rabbit";
        rLane.appendChild(rLabel);
        rLane.appendChild(createCells());

        const rToken = document.createElement("div");
        rToken.className = "racer-token rabbit-token" + (rabbitStomp ? " stomp" : "");
        rToken.style.left = `${calcLeftPercent(state.rabbitPos)}%`;
        rToken.textContent = "🐇";
        rLane.appendChild(rToken);
        trackLanes.appendChild(rLane);
    }

    function renderScoreboard() {
        scoreboardBody.innerHTML = "";
        state.players.forEach((p) => {
            const tr = document.createElement("tr");
            const pillClass = p.status === "Finished"
                ? "status-finished"
                : p.status === "Eaten"
                    ? "status-eaten"
                    : "status-racing";
            tr.innerHTML = `
                <td><strong>${p.avatar} ${p.name}</strong></td>
                <td>Space ${p.position} / ${state.trackLength}</td>
                <td>${p.correct}</td>
                <td>${p.incorrect}</td>
                <td><span class="status-pill ${pillClass}">${p.status}</span></td>
            `;
            scoreboardBody.appendChild(tr);
        });
    }

    function renderHeader() {
        roundIndicator.textContent = `Round ${state.round}`;
        rabbitDistance.textContent = `Giant Rabbit: Space ${state.rabbitPos}`;
        const active = state.players[state.turnIndex];
        turnIndicator.textContent = state.gameOver
            ? "Race Finished!"
            : active
                ? `Turn: ${active.avatar} ${active.name}`
                : "Turn: —";
    }

    function renderAll(hopPlayerId = null, rabbitStomp = false) {
        renderHeader();
        renderTrack(hopPlayerId, rabbitStomp);
        renderScoreboard();
    }

    function showFeedback(text, kind = "ok") {
        feedbackBox.textContent = text;
        feedbackBox.className = `feedback-box ${kind}`;
        feedbackBox.classList.remove("hidden");
    }

    function hideFeedback() {
        feedbackBox.classList.add("hidden");
    }

    function startTurn() {
        if (state.gameOver) return;

        const player = state.players[state.turnIndex];
        if (!player || player.status !== "Racing") {
            advanceTurn();
            return;
        }

        state.currentQuestion = nextQuestion();
        questionCategory.textContent = state.currentQuestion.category;
        questionText.textContent = state.currentQuestion.question;
        answersContainer.innerHTML = "";
        isLocked = false;

        state.currentQuestion.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "answer-btn";
            btn.textContent = opt;
            btn.disabled = player.isAI;
            btn.addEventListener("click", () => handleAnswer(idx));
            answersContainer.appendChild(btn);
        });

        renderAll();

        if (player.isAI) {
            showFeedback(`${player.name} is thinking...`, "ok");
            setTimeout(() => {
                if (state.gameOver) return;
                const willBeCorrect = Math.random() < Number(cfg.AI_ACCURACY);
                let chosenIdx = state.currentQuestion.correctIndex;
                if (!willBeCorrect) {
                    const wrong = [0, 1, 2, 3].filter((i) => i !== chosenIdx);
                    chosenIdx = wrong[Math.floor(Math.random() * wrong.length)];
                }
                handleAnswer(chosenIdx);
            }, 1000);
        }
    }

    function handleAnswer(selectedIndex) {
        if (isLocked || state.gameOver) return;
        isLocked = true;

        const player = state.players[state.turnIndex];
        const q = state.currentQuestion;
        const buttons = answersContainer.querySelectorAll(".answer-btn");
        buttons.forEach((b) => { b.disabled = true; });

        const isCorrect = selectedIndex === q.correctIndex;
        if (buttons[q.correctIndex]) buttons[q.correctIndex].classList.add("correct");

        if (isCorrect) {
            player.correct += 1;
            player.position = Math.min(state.trackLength, player.position + 1);
            sfxCorrect();
            showFeedback(`✅ Spot on, ${player.name}! Camel moves forward!`, "ok");

            if (player.position >= state.trackLength) {
                player.status = "Finished";
                renderAll(player.id, false);
                setTimeout(() => endGame(player), 900);
                return;
            }
            renderAll(player.id, false);
        } else {
            player.incorrect += 1;
            if (buttons[selectedIndex]) buttons[selectedIndex].classList.add("incorrect");
            sfxWrong();
            const exp = cfg.ENABLE_QUESTION_EXPLANATIONS ? ` ${q.explanation}` : "";
            showFeedback(`❌ Not quite, ${player.name}. Correct answer: "${q.options[q.correctIndex]}".${exp}`, "bad");
            renderAll();
        }

        setTimeout(() => {
            if (!state.gameOver) advanceTurn();
        }, isCorrect ? 1050 : 1850);
    }

    function advanceTurn() {
        if (state.gameOver) return;

        let nextIdx = state.turnIndex + 1;
        while (nextIdx < state.players.length && state.players[nextIdx].status !== "Racing") {
            nextIdx++;
        }

        if (nextIdx >= state.players.length) {
            moveGiantRabbit();
        } else {
            state.turnIndex = nextIdx;
            startTurn();
        }
    }

    function moveGiantRabbit() {
        state.rabbitPos = Math.min(state.trackLength, state.rabbitPos + 1);
        sfxRabbit();

        const newlyEaten = [];
        state.players.forEach((p) => {
            if (p.status === "Racing" && p.position <= state.rabbitPos) {
                p.status = "Eaten";
                newlyEaten.push(p.name);
            }
        });

        if (newlyEaten.length > 0) {
            sfxEaten();
            showFeedback(`🐇 CHOMP! THE GIANT RABBIT IS HUNGRY! Eliminated: ${newlyEaten.join(", ")}!`, "rabbit-alert");
        } else {
            showFeedback("🐇 THE GIANT RABBIT IS HUNGRY! It stomps closer...", "rabbit-alert");
        }

        renderAll(null, true);

        const survivors = state.players.filter((p) => p.status === "Racing");
        if (survivors.length === 0) {
            setTimeout(() => endGame("RABBIT"), 1400);
            return;
        }
        if (survivors.length === 1 && state.players.length > 1) {
            setTimeout(() => endGame(survivors[0]), 1400);
            return;
        }

        state.round += 1;
        const firstActive = state.players.findIndex((p) => p.status === "Racing");
        state.turnIndex = firstActive >= 0 ? firstActive : 0;

        setTimeout(() => {
            if (!state.gameOver) startTurn();
        }, 1450);
    }

    function endGame(winner) {
        state.gameOver = true;
        state.winner = winner;
        sfxVictory();

        if (winner === "RABBIT") {
            gameoverEmoji.textContent = "🐇";
            gameoverTitle.textContent = "The Giant Rabbit Wins!";
            gameoverMessage.textContent = "Everybody got eaten! Better brush up on your English tenses!";
        } else {
            gameoverEmoji.textContent = `${winner.avatar}🏆`;
            gameoverTitle.textContent = `${winner.name} Wins!`;
            gameoverMessage.textContent = "Congratulations! You outran the giant rabbit!";
        }

        const ranked = [...state.players].sort((a, b) => {
            if (a.status === "Finished" && b.status !== "Finished") return -1;
            if (b.status === "Finished" && a.status !== "Finished") return 1;
            if (a.status === "Racing" && b.status === "Eaten") return -1;
            if (b.status === "Racing" && a.status === "Eaten") return 1;
            return b.position - a.position || b.correct - a.correct;
        });

        gameoverRanking.innerHTML = "";
        ranked.forEach((p, idx) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>#${idx + 1}</td>
                <td><strong>${p.avatar} ${p.name}</strong></td>
                <td>${p.correct}</td>
                <td>${p.incorrect}</td>
                <td>${p.status}</td>
            `;
            gameoverRanking.appendChild(tr);
        });

        renderHeader();
        gameoverModal.classList.remove("hidden");
    }

    muteBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        muteBtn.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    });
    muteBtn.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";

    playAgainBtn.addEventListener("click", initGame);

    initGame();
})();