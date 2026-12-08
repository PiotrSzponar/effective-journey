const { spawnSync } = require("node:child_process");
const { existsSync, readdirSync } = require("node:fs");
const { join } = require("node:path");

const [task, ...args] = process.argv.slice(2);
const npmCli = process.env.npm_execpath;

if (!task || !npmCli) {
  console.error("Usage: npm run assignments -- <script> [arguments]");
  process.exit(1);
}

const assignmentsDir = join(__dirname, "..", "assignments");
const assignments = readdirSync(assignmentsDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => existsSync(join(assignmentsDir, name, "package.json")))
  .sort();

if (assignments.length === 0) {
  console.error("No npm projects were found under assignments/.");
  process.exit(1);
}

const npmArgs = task === "--install"
  ? ["ci", "--include=dev"]
  : [...(task === "test" ? [] : ["--if-present"]), "run", task, "--", ...args];

const failed = [];
for (const name of assignments) {
  console.log(`\n--- ${name} ---`);
  const result = spawnSync(process.execPath, [npmCli, ...npmArgs], {
    cwd: join(assignmentsDir, name),
    stdio: "inherit",
  });

  if (result.error) {
    console.error(result.error.message);
  }
  if (result.status !== 0) {
    failed.push(name);
  }
}

if (failed.length > 0) {
  console.error(`\nFailed assignments: ${failed.join(", ")}`);
  process.exitCode = 1;
}
