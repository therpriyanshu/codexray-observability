const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "../../logs/system.log");

exports.logMessage = (level, message) => {
  const log = `${new Date().toISOString()} [${level}] ${message}\n`;
  fs.appendFileSync(logFile, log, "utf8");
};
