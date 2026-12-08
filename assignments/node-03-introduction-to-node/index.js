const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { parseEnv } = require("node:util");

function nameFromArguments(args) {
  for (let index = 0; index < args.length; index += 1) {
    if (args[index] !== "--name") {
      continue;
    }

    const name = args[index + 1];
    if (name && !name.startsWith("--")) {
      return name;
    }
  }
}

function nameFromEnvFile() {
  try {
    const contents = readFileSync(join(__dirname, ".env"), "utf8");
    return parseEnv(contents.replace(/^\uFEFF/, "")).NAME;
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }
  }
}

const name = nameFromArguments(process.argv.slice(2)) || nameFromEnvFile() || "unknown user";
console.log(`Hello ${name}!`);
