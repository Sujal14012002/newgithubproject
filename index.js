require("dotenv").config();
const fs = require("fs");
const simpleGit = require("simple-git");
const git = simpleGit();

async function run() {
  const startDate = new Date("2025-01-01");
  const endDate = new Date("2025-12-31");
  
  let current = new Date(startDate);

  while (current <= endDate) {
    const formattedDate = current.toISOString().split("T")[0];

    // Modify file
    fs.appendFileSync("log.txt", `Commit for ${formattedDate}\n`);

    // Git commands
    await git.add(".");
    await git.commit(`Daily commit for ${formattedDate}`, {
      "--date": `${formattedDate} 12:00:00`
    });

    console.log(`Committed: ${formattedDate}`);
    current.setDate(current.getDate() + 1);
  }

  // Push once
  await git.push("origin", "main");

  console.log("🔥 All commits pushed successfully!");
}

run().catch(console.error);
