const fs = require("fs");

exports.analyzeLogs = (req, res) => {
  const data = fs.readFileSync("logs/sample.log", "utf8").split("\n");
  const logCounts = { INFO: 0, WARN: 0, ERROR: 0 };
  const errorMessages = {};

  data.forEach((line) => {
    if (line.includes("INFO")) logCounts.INFO++;
    if (line.includes("WARN")) logCounts.WARN++;
    if (line.includes("ERROR")) {
      logCounts.ERROR++;
      const msg = line.split("ERROR")[1]?.trim() || "Unknown error";
      errorMessages[msg] = (errorMessages[msg] || 0) + 1;
    }
  });

  const topErrors = Object.entries(errorMessages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  res.json({ logCounts, topErrors });
};
