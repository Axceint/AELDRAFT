// Self-host the search runtime so no third-party script runs beside client details.
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("public/ort", { recursive: true });
for (const ext of ["mjs", "wasm"]) {
  const file = `ort-wasm-simd-threaded.${ext}`;
  cpSync(`node_modules/onnxruntime-web/dist/${file}`, `public/ort/${file}`);
}
