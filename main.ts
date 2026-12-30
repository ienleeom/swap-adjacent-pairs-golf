import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputFile = readdirSync(inputDirectory).find((fileName) =>
  fileName.endsWith(".in"),
);
const inputText = readFileSync(`${inputDirectory}/${inputFile}`, "utf8");
const outputText = inputText
  .split("\n")
  .map((line) => {
    const characters = [...line];
    for (let index = 0; index + 1 < characters.length; index += 2) {
      [characters[index], characters[index + 1]] = [
        characters[index + 1],
        characters[index],
      ];
    }
    return characters.join("");
  })
  .join("\n");
writeFileSync(
  `${outputDirectory}/${inputFile.slice(0, -3)}.out`,
  outputText,
);
