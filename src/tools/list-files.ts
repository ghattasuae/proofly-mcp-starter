import { readdir } from "node:fs/promises";
import { resolve } from "node:path";
import type { Tool } from "../types.js";

export const listFiles: Tool = {
  name: "list-files",
  description: "Lists files in a directory. Absolute path required.",
  inputSchema: {
    type: "object",
    properties: {
      path: { type: "string", description: "Absolute directory path" },
    },
    required: ["path"],
  },
  handler: async (args) => {
    const path = String(args.path);
    if (!path.startsWith("/")) {
      throw new Error("Path must be absolute.");
    }
    const entries = await readdir(resolve(path), { withFileTypes: true });
    return {
      path,
      entries: entries.map((e) => ({
        name: e.name,
        type: e.isDirectory() ? "directory" : "file",
      })),
    };
  },
};
