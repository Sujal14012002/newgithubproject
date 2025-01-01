require("dotenv").config();
const fs = require("fs");
const simpleGit = require("simple-git");
const git = simpleGit();

async function run() {
  // Detect branch name
  const branch = (await git.branch()).current || "main";

  console.log(`📌 Current branch detected: ${branch}`);

  const startDate = new Date("2025-01-01");
  const endDate = new Date("2025-12-31");

  let current = new Date(startDate);

  while (current <= endDate) {
    const formattedDate = current.toISOString().split("T")[0];

    // Modify file
    fs.appendFileSync("log.txt", `Commit for ${formattedDate}\n`);

    // Create commit with date override
    await git.add(".");
    await git.commit(`Daily commit for ${formattedDate}`, {
      "--date": `${formattedDate} 12:00:00`
    });

    console.log(`Committed: ${formattedDate}`);
    current.setDate(current.getDate() + 1);
  }

  console.log("\n🚀 Pushing to GitHub...");
  await git.push("origin", branch);
  console.log("✅ All commits successfully pushed!");
}

run().catch(console.error);
