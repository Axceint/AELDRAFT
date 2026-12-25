import type { Metadata } from "next";
import { Mukta } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const mukta = Mukta({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-mukta" });

export const metadata: Metadata = {
  title: { default: "AELDRAFT: free legal drafting for India", template: "%s | AELDRAFT" },
  description: "Find an Indian legal notice, affidavit or agreement, fill in the details, then print it or save it to Word. Free, with no ads or accounts.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={mukta.variable}>
      <body className="flex min-h-dvh flex-col">
        <header className="no-print border-b border-rule bg-panel">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Main">
            <Link href="/" className="py-3 text-lg font-bold tracking-wide text-ledger">AELDRAFT</Link>
            <div className="flex gap-5">
              <Link href="/" className="py-3 hover:underline">Documents</Link>
              <Link href="/contribute" className="py-3 hover:underline">Contribute</Link>
            </div>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">{children}</main>
        <footer className="no-print mt-16 border-t border-rule bg-panel">
          <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-soft sm:px-6">
            AELDRAFT provides drafting templates, not legal advice. Have an advocate check every draft before it is sent, signed or filed.
          </p>
        </footer>
      </body>
    </html>
  );
}
