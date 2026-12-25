import * as fs from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = fs.readdirSync(inputDirectory).find((name) => name.endsWith(".in"));
const text = fs.readFileSync(inputDirectory + "/" + inputName, "utf8");
const lines = text === "" ? [] : text.split("\n");
if (text.endsWith("\n")) lines.pop();
const reversed = lines.map((line) => [...line].reverse().join(""));

fs.mkdirSync(outputDirectory, { recursive: true });
fs.writeFileSync(outputDirectory + "/" + inputName.slice(0, -3) + ".out", reversed.length === 0 ? "" : reversed.join("\n") + "\n");
