import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Drafter } from "@/components/drafter";
import { SourceCheck } from "@/components/source-check";
import { actLink, apiEnabled, readSnapshot } from "@/lib/sources.ts";
import { reviewState } from "@/lib/template.ts";
import { allTemplates } from "@/lib/templates.ts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => allTemplates().map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return allTemplates().find((t) => t.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await find(params);
  return { title: t?.title, description: t?.summary };
}

export default async function DraftPage({ params }: Props) {
  const t = await find(params);
  if (!t) notFound();
  const updateLink = `/contribute?kind=update&title=${encodeURIComponent(t.title)}`;

  return (
    <>
      <div className="no-print">
        <h1 className="mt-8 text-3xl font-bold">{t.title}</h1>
        <p className="mt-1 max-w-[65ch] text-lg text-soft">{t.summary}</p>
        {t.supersededBy && (
          <p className="mt-3 rounded bg-warn-bg px-4 py-3 text-warn">
            This is an older version. <Link className="underline" href={`/draft/${t.supersededBy}`}>Open the current one</Link>
          </p>
        )}
      </div>

      <Drafter template={t} state={reviewState(t)} />

      <div className="no-print mt-12 grid gap-x-12 gap-y-8 border-t border-rule pt-8 lg:grid-cols-2">
        <section>
          <h2 className="text-xl font-bold">Check before you use it</h2>
          <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5">
            {t.checklist.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2 className="text-xl font-bold">Where this comes from</h2>
          <p className="mt-3 max-w-[65ch]">{t.basis}</p>
          <ul className="mt-3 space-y-3">
            {t.law.map(({ act, sections }) => {
              const link = actLink(act);
              return (
                <li key={act}>
                  <a className="link" href={link.url} target="_blank" rel="noreferrer">{link.title}</a>
                  <span className="text-soft">: {/^\d/.test(sections) ? `sections ${sections}` : sections}</span>
                  <SourceCheck act={act} snapshot={readSnapshot(act)} live={apiEnabled()} />
                </li>
              );
            })}
            {t.links.map((l) => (
              <li key={l.url}><a className="link" href={l.url} target="_blank" rel="noreferrer">{l.label}</a></li>
            ))}
          </ul>
          <p className="mt-5">
            Something wrong or out of date? <Link className="link" href={updateLink}>Suggest an update</Link>
          </p>
        </section>
      </div>
    </>
  );
}
