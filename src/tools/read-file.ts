import { readFile as fsReadFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import type { Tool } from "../types.js";

const MAX_BYTES = 256 * 1024;

export const readFile: Tool = {
  name: "read-file",
  description: "Reads a text file. Absolute path required. 256 KB cap.",
  inputSchema: {
    type: "object",
    properties: {
      path: { type: "string", description: "Absolute file path" },
    },
    required: ["path"],
  },
  handler: async (args) => {
    const path = String(args.path);
    if (!path.startsWith("/")) {
      throw new Error("Path must be absolute.");
    }
    const info = await stat(resolve(path));
    if (info.size > MAX_BYTES) {
      throw new Error(`File too large (${info.size} bytes). 256 KB cap.`);
    }
    const content = await fsReadFile(resolve(path), "utf8");
    return { path, size: info.size, content };
  },
};
