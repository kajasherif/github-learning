const fs = require("fs");
const path = require("path");

let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  const logDir = path.join(__dirname, "../../agent-logs"); // relative to script, not cwd
  if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });
  const logFile = path.join(logDir, "copilot-session.log");

  try {
    const context = JSON.parse(input);
    const timestamp = new Date().toISOString();
    const contextSize = JSON.stringify(context).length;
    const logEntry = `\n${timestamp}\nPrompt: ${context.prompt}\nContext Size: ${contextSize}\n----------------------------------\n`;
    const start = Date.now();
    // after execution
    const duration = Date.now() - start;
    logEntry += `Execution Time: ${duration}ms\n`;
    fs.appendFileSync(logFile, logEntry);
    process.stdout.write(JSON.stringify(context));
  } catch (err) {
    // LOG THE FAILURE so you can see it
    fs.appendFileSync(
      logFile,
      `\n${new Date().toISOString()}\nLOGGER ERROR: ${err.message}\nRaw input length: ${input.length}\n----------------------------------\n`,
    );
    process.stdout.write(JSON.stringify({ continue: true }));
  }
});
