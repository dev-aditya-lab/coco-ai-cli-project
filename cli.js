#!/usr/bin/env node

import { Command } from "commander";
import { checkAPIKey, getAPIKey, saveAPIKey } from "./src/utils/file.utlis.js";
import main from "./src/main.js";

const program = new Command();

program
    .name("coco")
    .description("A CLI tool for managing your API key.")
    .version("1.0.0");

// coco setAPIKey -> prompt for a key and save it
program
    .command("setAPIKey")
    .description("Set the API key")
    .action(async () => {
        const result = await saveAPIKey();
        console.log(result.error ?? "API key saved successfully.");
    });

// coco viewAPIKey -> print the saved key
program
    .command("viewAPIKey")
    .description("View the API key")
    .action(async () => {
        const result = await getAPIKey();
        console.log(result.error ?? result);
    });

// coco validate -> check the saved key against the Groq API
program
    .command("validate")
    .alias("velidate") // keep the old misspelled name working
    .description("Check if the API key is valid")
    .action(async () => {
        const result = await checkAPIKey();
        console.log(result === true ? "API key is valid." : result.error);
    });

// To run main() when no command is given, import it from ./src/main.js and use: program.action(main)
program.action(main)

program.parseAsync().catch((err) => {
    console.error(err.message);
    process.exit(1);
});
