import fs from "fs/promises";
import path from "path";
import { CONFIG_DIR, HOME_DIR } from "./constent.js";

/**
 * Reads the content of settings file. (creates if not exists)
 * @returns {Promise<Object>} A promise resolving to the settings object.
 */
export async function getSettingsFile() {

    //Ensure the config directory exists
    try {
        await fs.access(CONFIG_DIR);
    } catch {
        await fs.mkdir(CONFIG_DIR, { recursive: true });
    }

    const settingsFilePath = path.join(CONFIG_DIR, "settings.json");

    try {
        await fs.access(settingsFilePath);
        const content = await fs.readFile(settingsFilePath, "utf-8");
        return JSON.parse(content);
    } catch {
        //If the settings file doesn't exist, create it 
        await fs.writeFile(settingsFilePath, JSON.stringify({}));
        return {};
    }
}

/**
 * Saves the API key to the settings file.
 * @param {string} apiKey - The API key to save.
 * @returns {Promise<boolean>} A promise resolving to true if the API key was saved successfully.
 */
export async function saveAPIKey(apiKey) {
    const settings = await getSettingsFile();
    settings.apiKey = apiKey;
    const settingsFilePath = path.join(CONFIG_DIR, "settings.json");
    await fs.writeFile(settingsFilePath, JSON.stringify({
        ...settings,
        apiKey: apiKey
    }));
    console.log("API key saved successfully.");
    return true;
}

/**
 * Retrieves the API key from the settings file.
 * @returns {Promise<string|null>} A promise resolving to the API key if it exists, or null if it doesn't.
 */
export async function getAPIKey() {
    const settings = await getSettingsFile();
    return settings.apiKey || null;
}