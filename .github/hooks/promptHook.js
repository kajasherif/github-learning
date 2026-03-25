const fs = require("fs");

let input = "";

process.stdin.on("data", (chunk) => {
  input += chunk;
});

process.stdin.on("end", () => {
  try {
    const context = JSON.parse(input);

    const normalizePrompt = (text) => text.trim().replace(/\s+/g, " ");

    const classifyTask = (text) => {
      if (/api|backend|server|database/i.test(text)) return "backend";
      if (/ui|frontend|component|layout/i.test(text)) return "frontend";
      if (/test|validation|qa/i.test(text)) return "testing";
      return "general";
    };

    const trimContext = (ctx) => {
      if (ctx.messages && ctx.messages.length > 6) {
        ctx.messages = ctx.messages.slice(-6);
      }
      return ctx;
    };

    const prompt = normalizePrompt(context.prompt || "");

    const taskType = classifyTask(prompt);

    trimContext(context);

    const contextSize = JSON.stringify(context).length;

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
