import readline from "readline/promises";

/**
 * Asks a single question on the terminal and resolves with the answer.
 * The readline interface is created lazily and closed right after, so it never
 * keeps the process alive for commands that don't need user input.
 * @param {string} question - The prompt shown to the user.
 * @returns {Promise<string>} The answer typed by the user.
 */
export async function ask(question) {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    try {
        return await rl.question(question);
    } finally {
        rl.close();
    }
}
