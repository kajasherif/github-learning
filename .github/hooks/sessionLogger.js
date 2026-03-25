const fs = require("fs");
const path = require("path");

let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const context = JSON.parse(input);

    const logDir = path.join(process.cwd(), "agent-logs");

    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir);
    }

    const logFile = path.join(logDir, "copilot-session.log");

    const timestamp = new Date().toISOString();

    const contextSize = JSON.stringify(context).length;

    const logEntry = `
${timestamp}
Prompt: ${context.prompt}
Context Size: ${contextSize}
----------------------------------
`;

    fs.appendFileSync(logFile, logEntry);

    process.stdout.write(JSON.stringify(context));
  } catch (err) {
    console.error("Logger error:", err);
    process.stdout.write(input);
  }
});
