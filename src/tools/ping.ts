import type { Tool } from "../types.js";

export const ping: Tool = {
  name: "ping",
  description: "Sanity check — returns a timestamped pong.",
  inputSchema: {
    type: "object",
    properties: {},
  },
  handler: async () => ({
    status: "pong",
    timestamp: new Date().toISOString(),
  }),
};
