/**
 * "You look delicious!" — Configuration Management
 *
 * This file is the permanent source of truth when hosted on a static server.
 * Helper functions allow temporary browser-local previews via localStorage
 * without modifying the original DEFAULT_CONFIG values.
 */

const CONFIG_STORAGE_KEY = "you_look_delicious_config_preview_v2";
const MATCH_STORAGE_KEY = "you_look_delicious_match_v2";

const DEFAULT_CONFIG = {
    // Branding displayed dynamically on every page
    GAME_TITLE: "You look delicious!",
    SCHOOL_NAME: "Your High School Name",
    SUBJECT_NAME: "English — 4th ESO",

    // Racetrack layout (in spaces)
    TRACK_LENGTH: 10,
    PLAYER_START_SPACE: 2,
    RABBIT_START_SPACE: 0,

    // AI opponent probability of answering correctly (0.0 to 1.0)
    AI_ACCURACY: 0.65,

    // Limits apply ONLY to Multiplayer / Teams mode.
    // Player vs Computer mode always has 1 human player + 1 AI opponent.
    MAX_PLAYERS: 6,
    MIN_PLAYERS: 2,

    // Gameplay features
    ENABLE_SOUND: true,
    ENABLE_QUESTION_EXPLANATIONS: true,
    QUESTION_TIME_LIMIT: 0, // 0 = no time limit (seconds)

    // Default mode selected on the main menu ("multiplayer" or "ai")
    DEFAULT_GAME_MODE: "multiplayer"
};

/**
 * Retrieves the active configuration by merging DEFAULT_CONFIG
 * with any temporary preview overrides stored in localStorage.
 * @returns {Object} The active configuration object.
 */
function getConfig() {
    const config = Object.assign({}, DEFAULT_CONFIG);
    try {
        const stored = localStorage.getItem(CONFIG_STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
                Object.keys(DEFAULT_CONFIG).forEach((key) => {
                    if (parsed[key] !== undefined && parsed[key] !== null) {
                        config[key] = parsed[key];
                    }
                });
            }
        }
    } catch (error) {
        console.warn("Could not parse local preview configuration. Using defaults.", error);
    }
    return config;
}

/**
 * Saves temporary preview overrides to localStorage for the current browser only.
 * Never mutates DEFAULT_CONFIG or writes to the server.
 * @param {Object} overrides - Partial or full configuration object.
 * @returns {Object} The newly merged active configuration.
 */
function saveConfig(overrides) {
    if (!overrides || typeof overrides !== "object") {
        throw new Error("Invalid configuration object.");
    }
    const clean = {};
    Object.keys(DEFAULT_CONFIG).forEach((key) => {
        if (overrides[key] !== undefined && overrides[key] !== null) {
            clean[key] = overrides[key];
        }
    });
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clean));
    return getConfig();
}

/**
 * Clears any temporary local preview overrides from localStorage,
 * restoring DEFAULT_CONFIG values.
 * @returns {Object} A fresh copy of DEFAULT_CONFIG.
 */
function resetConfig() {
    try {
        localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch (error) {
        console.warn("Could not clear local preview configuration.", error);
    }
    return Object.assign({}, DEFAULT_CONFIG);
}

/**
 * Applies branding (title, school, subject) dynamically to DOM elements.
 */
function applyBranding() {
    const cfg = getConfig();
    document.querySelectorAll("[data-brand='title']").forEach((el) => {
        el.textContent = cfg.GAME_TITLE;
    });
    document.querySelectorAll("[data-brand='school']").forEach((el) => {
        el.textContent = cfg.SCHOOL_NAME;
    });
    document.querySelectorAll("[data-brand='subject']").forEach((el) => {
        el.textContent = cfg.SUBJECT_NAME;
    });
}