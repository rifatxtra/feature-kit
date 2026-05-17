#!/usr/bin/env node

import { Command } from "commander";
import prompts from "prompts";
import chalk from "chalk";
import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import { transformSync } from "@babel/core";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const program = new Command();

program
  .name("feature-kit")
  .description("CLI to manage @rifatxtra/feature-kit components")
  .version("1.0.3");

async function getConfiguration() {
  const configPath = path.join(process.cwd(), "feature-kit.json");
  if (await fs.pathExists(configPath)) {
    return await fs.readJson(configPath);
  }
  return null;
}

function transpile(code, filename) {
  const result = transformSync(code, {
    filename,
    presets: ["@babel/preset-typescript"],
    plugins: [["@babel/plugin-transform-typescript", { isTSX: true }]],
    cloneInputAst: false,
    babelrc: false,
    configFile: false,
    retainLines: true,
  });
  return result.code;
}

program
  .command("init")
  .description("Initialize feature-kit in your project")
  .action(async () => {
    let config = await getConfiguration();

    if (config) {
      console.log(chalk.yellow("feature-kit is already initialized."));
      const { update } = await prompts({
        type: "confirm",
        name: "update",
        message: `Current language is ${config.language.toUpperCase()}. Do you want to change it?`,
        initial: false,
      });
      if (!update) return;
    } else {
      console.log(chalk.cyan("\nWelcome to Feature Kit!"));
      console.log(chalk.white("Select your preferred language:"));
      console.log(chalk.white("1: JSX (JavaScript)"));
      console.log(chalk.white("2: TS (TypeScript)"));
    }

    const response = await prompts({
      type: "number",
      name: "languageChoice",
      message: "Enter your choice (1 or 2):",
      validate: (value) =>
        value === 1 || value === 2 ? true : "Please enter 1 or 2",
    });

    if (!response.languageChoice) {
      console.log(chalk.red("Initialization cancelled."));
      return;
    }

    const language = response.languageChoice === 1 ? "jsx" : "ts";

    config = {
      language,
      paths: {
        components: "./src/components",
        contexts: "./src/contexts",
        utils: "./src/utils",
      },
    };

    await fs.writeJson(path.join(process.cwd(), "feature-kit.json"), config, {
      spaces: 2,
    });

    console.log(
      chalk.green(`\nSuccess! Initialized with ${language.toUpperCase()}.`),
    );
    console.log(chalk.gray("Settings saved to feature-kit.json\n"));
  });

program
  .command("add [components...]")
  .description("Add components to your project")
  .action(async (componentNames) => {
    const config = await getConfiguration();
    if (!config) {
      console.log(chalk.red("Please run 'npx feature-kit init' first."));
      return;
    }

    const librarySrc = path.join(__dirname, "../src");

    if (componentNames.length === 0) {
      // Prompt for components if none provided
      const availableComponents = await fs.readdir(
        path.join(librarySrc, "components"),
      );
      const choices = availableComponents
        .filter((f) => f.endsWith(".tsx") && f !== "index.tsx")
        .map((f) => ({
          title: f.replace(".tsx", ""),
          value: f.replace(".tsx", ""),
        }));

      const response = await prompts({
        type: "multiselect",
        name: "selected",
        message: "Select components to add:",
        choices,
        min: 1,
      });

      if (!response.selected) return;
      componentNames = response.selected;
    }

    for (const name of componentNames) {
      const sourcePath = path.join(librarySrc, "components", `${name}.tsx`);
      if (!(await fs.pathExists(sourcePath))) {
        console.log(chalk.red(`Component '${name}' not found.`));
        continue;
      }

      const destExt = config.language === "jsx" ? ".jsx" : ".tsx";
      const destPath = path.join(
        process.cwd(),
        config.paths.components,
        `${name}${destExt}`,
      );

      await fs.ensureDir(path.dirname(destPath));

      let content = await fs.readFile(sourcePath, "utf-8");

      if (config.language === "jsx") {
        content = transpile(content, `${name}.tsx`);
      }

      await fs.writeFile(destPath, content);
      console.log(chalk.green(`✔ Added ${name}${destExt}`));
    }
  });

program.parse();
