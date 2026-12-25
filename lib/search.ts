import { searchText, type Template } from "./template.ts";

export const MODEL = "Xenova/all-MiniLM-L6-v2";
export type Vectors = Record<string, { hash: string; vector: number[] }>;

const STOP = new Set("a an and for from i in is it me my need of on or please the to want with".split(" "));
const words = (s: string) =>
  s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w && !STOP.has(w));

/** Share of query words found in the template's search text. */
export function keywordScore(query: string, t: Template): number {
  const wanted = words(query);
  if (!wanted.length) return 0;
  const have = words(searchText(t));
  return wanted.filter((w) => have.some((h) => h === w || (w.length > 2 && h.startsWith(w)))).length / wanted.length;
}

const dot = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);

// Below this similarity, a match is more likely noise than the right document.
const MIN_SIMILARITY = 0.3;

export function rank(query: string, templates: Template[], vectors: Vectors, queryVector?: number[]) {
  return templates
    .map((template) => {
      const keyword = keywordScore(query, template);
      const similarity = queryVector ? dot(queryVector, vectors[template.slug].vector) : 0;
      return { template, keyword, similarity, score: queryVector ? similarity + keyword * 0.4 : keyword };
    })
    .filter((r) => r.similarity >= MIN_SIMILARITY || r.keyword >= 0.5)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.template);
}
