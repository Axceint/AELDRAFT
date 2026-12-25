"use client";

import { useState } from "react";
import type { ActRecord } from "@/lib/sources.ts";

const day = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function Details({ record }: { record: ActRecord }) {
  return (
    <div className="mt-1 text-sm">
      <p>
        {record.repealed === true && <strong className="text-error">Marked as repealed. </strong>}
        {record.repealed === false && "Not marked as repealed. "}
        {record.lastModified && `Source record last changed ${day(record.lastModified)}, which may not mean the law changed.`}
      </p>
      {Object.entries(record.sections ?? {}).map(([number, text]) => (
        <details key={number} className="mt-1">
          <summary className="cursor-pointer text-ledger">Read section {number}</summary>
          <p className="mt-1 max-w-[65ch] whitespace-pre-line">{text}</p>
        </details>
      ))}
    </div>
  );
}

export function SourceCheck({ act, snapshot, live }: { act: string; snapshot: ActRecord | null; live: boolean }) {
  const [state, setState] = useState<ActRecord | "loading" | "failed" | null>(snapshot);
  if (state && typeof state === "object") return <Details record={state} />;
  if (!live) return null;

  async function check() {
    setState("loading");
    try {
      const res = await fetch(`/api/acts/${act}`);
      if (!res.ok) throw new Error(String(res.status));
      setState(await res.json());
    } catch {
      setState("failed");
    }
  }
  return (
    <div className="mt-1 text-sm" aria-live="polite">
      {state === "failed" && <p className="text-error">India Code did not respond. Use the link above, or try again.</p>}
      <button type="button" className="link" onClick={check} disabled={state === "loading"}>
        {state === "loading" ? "Checking India Code…" : "Check status on India Code"}
      </button>
    </div>
  );
}
