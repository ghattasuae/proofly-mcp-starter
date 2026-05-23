import { ping } from "./ping.js";
import { add } from "./add.js";
import { listFiles } from "./list-files.js";
import { readFile } from "./read-file.js";
import type { Tool } from "../types.js";

export const TOOLS: Record<string, Tool> = {
  [ping.name]: ping,
  [add.name]: add,
  [listFiles.name]: listFiles,
  [readFile.name]: readFile,
};
