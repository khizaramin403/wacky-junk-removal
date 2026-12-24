// Saves every site photo into public/photos so the new site no longer depends
// on the old Webador site. Safe to re-run: photos already saved are skipped.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const base = "https://primary.jwwb.nl/public/m/n/c/temp-fqhewcxknyeggatqsdnd/";
const photos = JSON.parse(readFileSync("src/data/photos.json", "utf8"));
mkdirSync("public/photos", { recursive: true });

let failed = 0;
for (const [id, p] of Object.entries(photos)) {
  const file = `public/photos/${id}.jpg`;
  if (existsSync(file)) continue;
  try {
    const res = await fetch(`${base}${p.path}?enable-io=true&width=1200`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    console.log("saved", file);
  } catch (e) {
    failed++;
    console.error("could not save", file, e.message);
  }
}
console.log(failed ? `${failed} photos failed. Run it again.` : "All photos are saved.");
process.exitCode = failed ? 1 : 0;
