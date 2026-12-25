import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import acts from "../content/acts.json" with { type: "json" };

/**
 * Where Act details come from, in order:
 *   1. content/snapshots/<key>.json  (a copy we are permitted to keep)
 *   2. the India Code API            (only when INDIACODE_API=on)
 *   3. otherwise just the link
 */
export type ActRecord = {
  title: string;
  actNumber?: string;
  year?: string;
  repealed?: boolean;
  /** When the source last changed its record, which is not always a change in the law. */
  lastModified?: string;
  /** Section number to text. Snapshots only. */
  sections?: Record<string, string>;
  via: "snapshot" | "indiacode";
};

const API = "https://indiacode.gov.in/server/api/core/items/";
const catalogue: Record<string, { title: string; id: string }> = acts;

export const apiEnabled = () => process.env.INDIACODE_API === "on";
export const knownAct = (key: string) => Object.hasOwn(catalogue, key);
export const actLink = (key: string) => ({
  title: catalogue[key].title,
  url: `https://indiacode.gov.in/act/${catalogue[key].id}`,
});

export function readSnapshot(key: string): ActRecord | null {
  if (!knownAct(key)) return null;
  const file = join(process.cwd(), "content/snapshots", `${key}.json`);
  return existsSync(file) ? { ...JSON.parse(readFileSync(file, "utf8")), via: "snapshot" } : null;
}

type Item = {
  name?: unknown;
  lastModified?: unknown;
  metadata?: Record<string, { value?: unknown }[]>;
};

export function parseItem(item: Item): ActRecord {
  const meta = (key: string) => {
    const value = item.metadata?.[key]?.[0]?.value;
    return typeof value === "string" ? value : undefined;
  };
  const title = meta("dc.title") ?? item.name;
  if (typeof title !== "string") throw new Error("Unexpected India Code response");
  const repealed = meta("dc.identifier.repealed");
  return {
    title,
    actNumber: meta("dc.identifier.act_number"),
    year: meta("dc.date.act_year"),
    repealed: repealed === "true" ? true : repealed === "false" ? false : undefined,
    lastModified: typeof item.lastModified === "string" ? item.lastModified : undefined,
    via: "indiacode",
  };
}

/** Live lookup. India Code's policy forbids storing API data, so never cache this. */
export async function fetchAct(key: string): Promise<ActRecord> {
  const res = await fetch(API + catalogue[key].id, {
    headers: { accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`India Code returned ${res.status}`);
  return parseItem(await res.json());
}
