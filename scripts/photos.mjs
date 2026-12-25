// Saves every site photo into public/photos as WebP so the new site no longer depends
// on the old Webador site. Safe to re-run: photos already saved are skipped.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import sharp from "sharp"; // installed with Next.js

const base = "https://primary.jwwb.nl/public/m/n/c/temp-fqhewcxknyeggatqsdnd/";
const photos = JSON.parse(readFileSync("src/data/photos.json", "utf8"));
mkdirSync("public/photos", { recursive: true });

let failed = 0;
for (const [id, p] of Object.entries(photos)) {
  const file = `public/photos/${id}.webp`;
  if (existsSync(file)) continue;
  try {
    const res = await fetch(`${base}${p.path}?enable-io=true&width=1200`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const image = sharp(Buffer.from(await res.arrayBuffer()));
    // Some originals are PNG screenshots, which need a higher quality.
    const { format } = await image.metadata();
    await image.webp({ quality: format === "png" ? 90 : 78, effort: 6, smartSubsample: true }).toFile(file);
    console.log("saved", file);
  } catch (e) {
    failed++;
    console.error("could not save", file, e.message);
  }
}
console.log(failed ? `${failed} photos failed. Run it again.` : "All photos are saved.");
process.exitCode = failed ? 1 : 0;
