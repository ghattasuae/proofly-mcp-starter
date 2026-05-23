import type { Tool } from "../types.js";

export const add: Tool = {
  name: "add",
  description: "Adds two numbers.",
  inputSchema: {
    type: "object",
    properties: {
      a: { type: "number", description: "First addend" },
      b: { type: "number", description: "Second addend" },
    },
    required: ["a", "b"],
  },
  handler: async (args) => {
    const a = Number(args.a);
    const b = Number(args.b);
    if (Number.isNaN(a) || Number.isNaN(b)) {
      throw new Error("Both `a` and `b` must be numbers.");
    }
    return { result: a + b };
  },
};
