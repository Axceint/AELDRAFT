// Rebuilds content/embeddings.json. Run after changing a title, summary or alias.
import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { env, pipeline } from "@huggingface/transformers";
import { MODEL, type Vectors } from "../lib/search.ts";
import { searchText } from "../lib/template.ts";
import { allTemplates } from "../lib/templates.ts";

env.cacheDir = ".cache/models";
const embed = await pipeline("feature-extraction", MODEL, { dtype: "q8" });
const out: Vectors = {};
for (const t of allTemplates()) {
  const text = searchText(t);
  const { data } = await embed(text, { pooling: "mean", normalize: true });
  out[t.slug] = {
    hash: createHash("sha256").update(text).digest("hex"),
    vector: Array.from(data as Float32Array, (n) => Number(n.toFixed(5))),
  };
}
writeFileSync("content/embeddings.json", JSON.stringify(out) + "\n");
console.log(`Indexed ${Object.keys(out).length} templates`);
