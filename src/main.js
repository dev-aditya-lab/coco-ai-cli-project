import { checkAPIKey, getAPIKey, getSettingsFile, saveAPIKey } from "./utils/file.utlis.js";
import initGraph from "./ai/graph/graph.js";
/**
 * Default entry point: makes sure a valid API key exists, then prints it.
 * @returns {Promise<void>}
 */
async function main() {
    const settings = await getSettingsFile();
    if (!settings.apiKey || settings.apiKey.trim() === "") {
        await saveAPIKey();
    }

    const validity = await checkAPIKey();
    if (validity !== true) {
        console.error(validity.error);
        return;
    }

    await initGraph()
}

export default main;
