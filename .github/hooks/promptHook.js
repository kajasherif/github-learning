module.exports = async function promptHook(context) {
  try {
    const input = context.prompt;

    let taskType = "general";

    if (/api|backend|server|database/i.test(input)) {
      taskType = "backend";
    } else if (/ui|component|frontend|layout/i.test(input)) {
      taskType = "frontend";
    } else if (/test|validate/i.test(input)) {
      taskType = "testing";
    }

    const contextSize = JSON.stringify(context).length;

    console.log("=== HOOK DEBUG ===");
    console.log("Task Type:", taskType);
    console.log("Context Size:", contextSize);

    if (context.messages && context.messages.length > 10) {
      context.messages = context.messages.slice(-6);
    }

    context.prompt = `
[HOOK METADATA]
Task Type: ${taskType}
Context Size: ${contextSize}

${input}
`;

    return context;
  } catch (err) {
    console.error("Hook Error:", err);
    return context;
  }
};
