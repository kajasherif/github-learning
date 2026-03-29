const fs = require("fs");
const path = require("path");

let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const context = JSON.parse(input);

    const prompt = context.prompt || "";

    // -------- Task classification --------
    let taskType = "general";

    if (/api|backend|server|database/i.test(prompt)) {
      taskType = "backend";
    } else if (/ui|frontend|component|layout/i.test(prompt)) {
      taskType = "frontend";
    } else if (/test|qa|validation/i.test(prompt)) {
      taskType = "testing";
    }

    // -------- Context optimization --------
    if (context.messages) {
      context.messages = context.messages.filter((m) => m.role !== "tool");

      const MAX_MESSAGES = 5;

      if (context.messages.length > MAX_MESSAGES) {
        context.messages = context.messages.slice(-MAX_MESSAGES);
      }
    }

    // -------- Token guardrail --------
    const MAX_CONTEXT_SIZE = 12000;

    let contextSize = JSON.stringify(context).length;

    if (contextSize > MAX_CONTEXT_SIZE) {
      context.messages = context.messages.slice(-3);
      contextSize = JSON.stringify(context).length;
    }

    // -------- Inject metadata --------
    context.prompt = `
[HOOK METADATA]
Task Type: ${taskType}
Context Size: ${contextSize}

${prompt}
`;

    // -------- SESSION LOGGER --------
    const logDir = path.join(process.cwd(), "agent-logs");

    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir);
    }

    const logFile = path.join(logDir, "copilot-session.log");

    const logEntry = `
${new Date().toISOString()}
Task Type: ${taskType}
Prompt: ${prompt}
Context Size: ${contextSize}
----------------------------------
`;

    fs.appendFileSync(logFile, logEntry);

    // -------- RETURN MODIFIED CONTEXT --------
    process.stdout.write(JSON.stringify(context));
  } catch (err) {
    console.error("Hook error:", err);

    process.stdout.write(input);
  }
});
