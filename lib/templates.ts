import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseTemplate, type Template } from "./template.ts";

const dir = join(process.cwd(), "content/templates");

export function allTemplates(): Template[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => parseTemplate(readFileSync(join(dir, f), "utf8"), f.slice(0, -3)));
}
