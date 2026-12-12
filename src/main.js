import { getAPIKey, getSettingsFile, saveAPIKey } from "./utils/file.utlis.js";
import { CONFIG_DIR } from "./utils/constent.js";
import fs from "fs/promises";
import path from "path";
import rl from "./utils/readline.js";

async function main() {
    const settings = await getSettingsFile();
    // console.log("Settings:", settings);
    if (!settings.apiKey || settings.apiKey.trim() === "") {
        let apiKey = "";
        while (apiKey.trim() === "") {
            apiKey = await rl.question("Please enter your API key: ");
        }
        await saveAPIKey(apiKey.trim());
    }
    rl.close();


    const apiKey = await getAPIKey();
    console.log(apiKey)
}

export default main;