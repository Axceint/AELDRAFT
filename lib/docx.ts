import { AlignmentType, convertMillimetersToTwip, Document, Packer, Paragraph, TextRun } from "docx";
import type { Block } from "./template.ts";

export async function toDocx(title: string, blocks: Block[]): Promise<Blob> {
  const align = {
    title: AlignmentType.CENTER,
    heading: AlignmentType.LEFT,
    right: AlignmentType.RIGHT,
    para: AlignmentType.LEFT,
  };
  const margin = convertMillimetersToTwip(25);
  const doc = new Document({
    title,
    creator: "",
    styles: { default: { document: { run: { font: "Times New Roman", size: 24 } } } },
    sections: [{
      properties: {
        page: {
          size: { width: convertMillimetersToTwip(210), height: convertMillimetersToTwip(297) },
          margin: { top: margin, right: margin, bottom: margin, left: margin },
        },
      },
      children: blocks.map((block) => new Paragraph({
        alignment: align[block.kind],
        keepNext: block.kind === "title" || block.kind === "heading",
        spacing: { after: 200, line: 360 },
        children: block.runs.flatMap((run) =>
          run.text.split("\n").map((text, i) => new TextRun({
            text,
            break: i ? 1 : 0,
            bold: block.kind === "title" || block.kind === "heading",
          }))),
      })),
    }],
  });
  return Packer.toBlob(doc);
}
