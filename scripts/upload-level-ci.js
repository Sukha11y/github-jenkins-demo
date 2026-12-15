const { spawnSync } = require("child_process");

function git(args) {
  const result = spawnSync("git", args, { encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error((result.stderr || result.stdout || "git failed").trim());
  }
  return result.stdout.trim();
}

function branchName() {
  const raw =
    process.env.CHANGE_BRANCH ||
    process.env.BRANCH_NAME ||
    process.env.GIT_BRANCH ||
    git(["rev-parse", "--abbrev-ref", "HEAD"]);
  return raw.replace(/^origin\//, "");
}

const args = [
  "level-ci",
  "--branch",
  branchName(),
  "--commit-hash",
  process.env.GIT_COMMIT || git(["rev-parse", "HEAD"]),
];

if (process.env.CHANGE_ID) {
  args.push("--pull-request", process.env.CHANGE_ID);
}

if (process.env.CHANGE_TARGET) {
  args.push("--target-branch", process.env.CHANGE_TARGET);
}

const result = spawnSync("npx", args, { stdio: "inherit", shell: true });
process.exit(result.status === null ? 1 : result.status);
