"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { MODEL, rank, type Vectors } from "@/lib/search.ts";
import { reviewState, type Template } from "@/lib/template.ts";

type Embed = (text: string) => Promise<number[]>;
let loading: Promise<Embed> | undefined;

/** Loads the search model once. The query itself never leaves the browser. */
function loadModel(): Promise<Embed> {
  loading ??= (async () => {
    const { env, pipeline } = await import("@huggingface/transformers");
    const wasm = env.backends.onnx.wasm;
    if (wasm) {
      wasm.wasmPaths = {
        mjs: new URL("/ort/ort-wasm-simd-threaded.mjs", location.href).href,
        wasm: new URL("/ort/ort-wasm-simd-threaded.wasm", location.href).href,
      };
    }
    const extract = await pipeline("feature-extraction", MODEL, { dtype: "q8", device: "wasm" });
    return async (text: string) =>
      Array.from((await extract(text, { pooling: "mean", normalize: true })).data as Float32Array);
  })();
  loading.catch(() => (loading = undefined));
  return loading;
}

const STATUS = { unverified: "Not verified yet", verified: "Verified", overdue: "Review overdue" };

function Row({ t }: { t: Template }) {
  const state = reviewState(t);
  return (
    <li>
      <Link href={`/draft/${t.slug}`} className="group grid gap-x-6 px-4 py-3.5 hover:bg-tint sm:grid-cols-[17rem_1fr_9rem] sm:items-baseline sm:px-5">
        <span className="text-lg font-medium text-ledger group-hover:underline">{t.title}</span>
        <span className="text-soft">{t.summary}</span>
        <span className={`text-sm sm:text-right ${state === "verified" ? "text-ledger" : "text-warn"}`}>{STATUS[state]}</span>
      </Link>
    </li>
  );
}

const List = ({ items }: { items: Template[] }) => (
  <ul className="divide-y divide-rule overflow-hidden rounded border border-rule bg-panel">
    {items.map((t) => <Row key={t.slug} t={t} />)}
  </ul>
);

export function Finder({ templates, vectors }: { templates: Template[]; vectors: Vectors }) {
  const [query, setQuery] = useState("");
  const [match, setMatch] = useState<{ query: string; vector: number[] }>();
  const [model, setModel] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const latest = useRef("");
  const text = query.trim();

  useEffect(() => {
    latest.current = text;
    if (text.length < 3) return;
    const timer = setTimeout(async () => {
      try {
        setModel((m) => (m === "ready" ? m : "loading"));
        const embed = await loadModel();
        const vector = await embed(text);
        setModel("ready");
        if (latest.current === text) setMatch({ query: text, vector });
      } catch (error) {
        console.error("Search model unavailable:", error);
        setModel("failed");
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [text]);

  const results = useMemo(
    () => (text ? rank(text, templates, vectors, match?.query === text ? match.vector : undefined) : []),
    [text, templates, vectors, match],
  );
  const categories = [...new Set(templates.map((t) => t.category))];
  const pending = text.length >= 3 && match?.query !== text && model !== "failed";

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="mt-10 text-3xl font-bold sm:mt-14 sm:text-4xl">What do you need to draft?</h1>
      <p className="mt-2 max-w-[65ch] text-lg text-soft">
        Find the document, fill in the details, then print it or save it to Word. What you type into a draft stays in this browser.
      </p>
      <form role="search" className="mt-6" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="q" className="font-medium">Describe the document or the problem</label>
        <input
          id="q" type="search" value={query} onChange={(e) => setQuery(e.target.value)} maxLength={200} autoComplete="off"
          placeholder="For example: tenant has not paid rent and will not leave"
          className="control mt-1.5 py-3 text-lg"
        />
      </form>
      <p className="mt-2 min-h-6 text-sm text-soft" role="status">
        {model === "loading" && "Loading smarter search. Keyword matches are shown meanwhile."}
        {model === "failed" && "Showing keyword matches only, because smarter search could not load."}
        {model === "ready" && text && !pending && `${results.length} ${results.length === 1 ? "match" : "matches"}`}
      </p>

      {text ? (
        <section className="mt-3" aria-label="Search results">
          {results.length > 0 && <List items={results} />}
          {results.length === 0 && !pending && <h2 className="text-xl font-bold">No matching document yet</h2>}
          {!pending && (
            <p className="mt-4">
              {results.length > 0 ? "Not what you need? " : "You can add it or ask for it. "}
              <Link className="link" href="/contribute">Tell us what is missing</Link>
            </p>
          )}
        </section>
      ) : (
        categories.map((category) => (
          <section key={category} className="mt-8 first-of-type:mt-4">
            <h2 className="mb-2 text-xl font-bold">{category}</h2>
            <List items={templates.filter((t) => t.category === category)} />
          </section>
        ))
      )}
    </div>
  );
}
