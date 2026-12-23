import { readFile } from "node:fs/promises";
import path from "node:path";

// Loads the site fonts for the share pictures (next/og needs the font data itself).
// Files live in assets/fonts (SIL Open Font License) and are included in the
// deployment by outputFileTracingIncludes in next.config.
export async function loadCardFonts() {
  const dir = path.join(process.cwd(), "assets", "fonts");
  const [fredoka, nunito] = await Promise.all([
    readFile(path.join(dir, "Fredoka-700.woff")),
    readFile(path.join(dir, "Nunito-700.woff")),
  ]);
  return [
    { name: "Fredoka", data: fredoka, weight: 700 as const, style: "normal" as const },
    { name: "Nunito", data: nunito, weight: 700 as const, style: "normal" as const },
  ];
}
