import type { Metadata } from "next";
import { ContributeForm } from "@/components/contribute-form";

export const metadata: Metadata = {
  title: "Contribute",
  description: "Add an Indian legal document, ask for a missing one, or report one that needs updating.",
};

export default function Contribute() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mt-10 text-3xl font-bold">Add or correct a document</h1>
      <p className="mt-2 max-w-[65ch] text-lg text-soft">
        Share a document others can use, ask for one that is missing, or report one that is out of date. Everything is reviewed before it appears here.
      </p>
      <ContributeForm />
    </div>
  );
}
