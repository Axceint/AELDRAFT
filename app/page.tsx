import { Finder } from "@/components/finder";
import vectors from "@/content/embeddings.json";
import { allTemplates } from "@/lib/templates.ts";

export default function Home() {
  // shortcut: every template ships to the browser, move search text to its own file past a few hundred.
  const templates = allTemplates().filter((t) => t.status === "current");
  return <Finder templates={templates} vectors={vectors} />;
}
