import fs from "fs/promises";
import path from "path";
import { CONFIG_DIR } from "./constent.js";
import axios from "axios";
import { ask } from "./readline.js";

const SETTINGS_FILE_PATH = path.join(CONFIG_DIR, "settings.json");

/**
 * Reads the content of the settings file. (creates it if it does not exist)
 * @returns {Promise<Object>} A promise resolving to the settings object.
 */
export async function getSettingsFile() {
    // Ensure the config directory exists
    await fs.mkdir(CONFIG_DIR, { recursive: true });

    try {
        const content = await fs.readFile(SETTINGS_FILE_PATH, "utf-8");
        return JSON.parse(content);
    } catch {
        // File is missing or contains invalid JSON -> start with empty settings
        await fs.writeFile(SETTINGS_FILE_PATH, JSON.stringify({}));
        return {};
    }
}

/**
 * Asks the user for an API key and saves it to the settings file.
 * If a key is already saved, pressing Enter on an empty answer keeps it.
 * @returns {Promise<{apiKey: string}|{error: string}>} The saved key, or an error object.
 */
export async function saveAPIKey() {
    const settings = await getSettingsFile();
    const hasKey = Boolean(settings.apiKey && settings.apiKey.trim());

    let apiKey = "";
    if (hasKey) {
        apiKey = (await ask("An API key is already set. Enter a new one (or press Enter to keep it): ")).trim();
        if (apiKey === "") {
            return { apiKey: settings.apiKey };
        }
    } else {
        // Keep asking until a non-empty key is entered
        while (apiKey === "") {
            apiKey = (await ask("Please enter your API key: ")).trim();
        }
    }

    await fs.writeFile(SETTINGS_FILE_PATH, JSON.stringify({ ...settings, apiKey }));
    return { apiKey };
}

/**
 * Checks the saved API key against the Groq API.
 * @returns {Promise<true|{error: string}>} true if the key is valid, otherwise an error object.
 */
export async function checkAPIKey() {
    const settings = await getSettingsFile();
    if (!settings.apiKey || settings.apiKey.trim() === "") {
        return {
            error: "API key not found. Use 'coco setAPIKey' to set your API key."
        };
    }
    try {
        await axios.get("https://api.groq.com/openai/v1/models", {
            headers: {
                Authorization: `Bearer ${settings.apiKey}`
            }
        });
        return true;
    } catch (error) {
        // 401/403 means the key itself is wrong; anything else is a connectivity/server problem
        const status = error.response?.status;
        if (status === 401 || status === 403) {
            return {
                error: "Invalid API key. Use 'coco setAPIKey' to set your new API key."
            };
        }
        return {
            error: `Could not validate the API key (${error.message}). Check your internet connection and try again.`
        };
    }
}

/**
 * Retrieves the API key from the settings file (no network call).
 * @returns {Promise<string|{error: string}>} The API key, or an error object if none is saved.
 */
export async function getAPIKey() {
    const settings = await getSettingsFile();
    if (!settings.apiKey || settings.apiKey.trim() === "") {
        return {
            error: "API key not found. Use 'coco setAPIKey' to set your API key."
        };
    }
    return settings.apiKey;
}
