require("dotenv").config();
const fs = require("fs");
const simpleGit = require("simple-git");
const git = simpleGit();

async function run() {

  // Detect active branch (master/main)
  const branch = (await git.branch()).current || "master";
  console.log(`📌 Current branch: ${branch}`);

  const startDate = new Date("2025-01-01");
  const today = new Date(); // <-- END DATE AUTO

  let current = new Date(startDate);

  while (current <= today) {
    const formattedDate = current.toISOString().split("T")[0];

    // Write something so commit is not empty
    fs.appendFileSync("log.txt", `Commit for ${formattedDate}\n`);

    // Commit with custom date
    await git.add(".");
    await git.commit(`Daily Auto Commit: ${formattedDate}`, {
      "--date": `${formattedDate} 12:00:00`,
    });

    console.log(`✔️ Committed: ${formattedDate}`);

    current.setDate(current.getDate() + 1);
  }

  console.log("\n⬆️ Pushing commits to GitHub...");
  await git.push("origin", branch, ["--force"]); // if rewritten history use --force

  console.log("🎉 Done! Your GitHub graph will now show filled squares!");
}

run().catch(console.error);
