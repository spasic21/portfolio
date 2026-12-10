// Runs before `npm run deploy`. The live site should always match main, so refuse to
// deploy from any other branch, or with uncommitted changes that main doesn't have.
import {execSync} from "node:child_process";

const git = (args) => execSync(`git ${args}`, {encoding: "utf8"}).trim();

const branch = git("rev-parse --abbrev-ref HEAD");
if (branch !== "main") {
    console.error(`\nDeploy stopped: you're on "${branch}". Merge it into main, then run:\n  git switch main\n  npm run deploy\n`);
    process.exit(1);
}

if (git("status --porcelain")) {
    console.error("\nDeploy stopped: main has uncommitted changes. Commit or stash them first.\n");
    process.exit(1);
}
