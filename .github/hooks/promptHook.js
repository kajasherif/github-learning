const fs = require("fs");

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
      // remove noisy tool messages
      context.messages = context.messages.filter((m) => m.role !== "tool");

      // keep only last 5 messages
      const MAX_MESSAGES = 5;

      if (context.messages.length > MAX_MESSAGES) {
        context.messages = context.messages.slice(-MAX_MESSAGES);
      }
    }

    // -------- Token guardrail --------
    const MAX_CONTEXT_SIZE = 12000;

    let contextSize = JSON.stringify(context).length;

    if (contextSize > MAX_CONTEXT_SIZE) {
      // aggressive trimming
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

    process.stdout.write(JSON.stringify(context));
  } catch (err) {
    console.error("Hook error:", err);

    process.stdout.write(input);
  }
});
