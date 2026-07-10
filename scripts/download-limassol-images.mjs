#!/usr/bin/env node
/**
 * Download Limassol / Cyprus imagery from verified Wikimedia Commons URLs.
 * Each site image is distinct and location-appropriate — no Ephesus/Kuşadası leftovers.
 * Run: node scripts/download-limassol-images.mjs
 */
import { writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", "public/images");
const UA = "LimassolShoreExcursions/1.0 (https://limassolshoreexcursions.com; image setup)";

/** Verified direct upload.wikimedia.org URLs — preferred when available. */
const DIRECT_IMAGES = {
  "hero-home.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Petra_tou_romiou_5.jpg/1920px-Petra_tou_romiou_5.jpg",
  "og-default.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Theatre_Kourion_Cyprus.jpg/1920px-Theatre_Kourion_Cyprus.jpg",
  "cruise-port.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Limassol_01-2017_img09_sea_port.jpg/1920px-Limassol_01-2017_img09_sea_port.jpg",
  "kourion.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Kourion_BW_2023-09-22_09-07-20.jpg/1920px-Kourion_BW_2023-09-22_09-07-20.jpg",
  "aphrodite.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Petra_tou_romiou_3.jpg/1920px-Petra_tou_romiou_3.jpg",
  "kolossi.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Castillo_de_Kolossi%2C_Chipre%2C_2021-12-14%2C_DD_01.jpg/1920px-Castillo_de_Kolossi%2C_Chipre%2C_2021-12-14%2C_DD_01.jpg",
  "troodos.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Eastern_side_of_Troodos_Mountains%2C_Cyprus_01.jpg/1920px-Eastern_side_of_Troodos_Mountains%2C_Cyprus_01.jpg",
  "wine.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Zenon_Winery_Vineyards.jpg/1920px-Zenon_Winery_Vineyards.jpg",
  "coast.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Pomos%2C_Cyprus%2C_view_along_coast_to_northeast.jpg/1920px-Pomos%2C_Cyprus%2C_view_along_coast_to_northeast.jpg",
  "marina.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Limassol_01-2017_img18_Marina.jpg/1920px-Limassol_01-2017_img18_Marina.jpg",
  "old-town.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/The_Medieval_Castle_of_Limassol.jpg/1920px-The_Medieval_Castle_of_Limassol.jpg",
  "private.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Road_in_Akamas_Peninsula%2C_Cyprus_01.jpg/1920px-Road_in_Akamas_Peninsula%2C_Cyprus_01.jpg",
  "food.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Grilled_haloumi_cheese_in_Cyprus.JPG/1920px-Grilled_haloumi_cheese_in_Cyprus.JPG",
  "history.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Episkopi_01-2017_img04_Kourion.jpg/1920px-Episkopi_01-2017_img04_Kourion.jpg",
  "castles.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Castillo_de_Kolossi%2C_Chipre%2C_2021-12-14%2C_DD_07.jpg/1920px-Castillo_de_Kolossi%2C_Chipre%2C_2021-12-14%2C_DD_07.jpg",
  "mountains.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Troodos_Mountains_from_Mt_Tripylos%2C_Cyprus.jpg/1920px-Troodos_Mountains_from_Mt_Tripylos%2C_Cyprus.jpg",
  "village.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/OmodosMar152023_02.jpg/1920px-OmodosMar152023_02.jpg",
  "compare.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Amphitheatre_Bay_after_a_storm%2C_Akamas_Peninsula%2C_Cyprus.jpg/1920px-Amphitheatre_Bay_after_a_storm%2C_Akamas_Peninsula%2C_Cyprus.jpg",
  "family.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/f/f0/Chypre_Limassol_Lady_S_Mile_Plage_-_panoramio.jpg",
  "luxury.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/House_of_Dionysus%2C_Paphos_Archaeological_Park%2C_Cyprus_%2822455055040%29.jpg/1920px-House_of_Dionysus%2C_Paphos_Archaeological_Park%2C_Cyprus_%2822455055040%29.jpg",
  "highlights.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Roca_de_Afrodita%2C_Chipre%2C_2021-12-10%2C_DD_65.jpg/1920px-Roca_de_Afrodita%2C_Chipre%2C_2021-12-10%2C_DD_65.jpg",
  "photography.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Petra_Tou_Romiou_%28Rock_of_the_Greek%29%2C_or_Aphrodites_Rock_%288010193601%29.jpg/1920px-Petra_Tou_Romiou_%28Rock_of_the_Greek%29%2C_or_Aphrodites_Rock_%288010193601%29.jpg",
  "beach.jpg":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Kapparis_beach_Cyprus_%2829851990628%29.jpg/1920px-Kapparis_beach_Cyprus_%2829851990628%29.jpg",
};

/** Fallback via Commons API when direct URL fails. */
const COMMONS_CANDIDATES = {
  "hero-home.jpg": [
    "File:Petra tou romiou 5.jpg",
    "File:Roca de Afrodita, Chipre, 2021-12-10, DD 65.jpg",
    "File:Petra tou romiou 3.jpg",
  ],
  "og-default.jpg": [
    "File:Theatre Kourion Cyprus.jpg",
    "File:Kourion BW 2023-09-22 09-07-20.jpg",
    "File:Kourion theatre southeast 2010.jpg",
  ],
  "cruise-port.jpg": [
    "File:Limassol 01-2017 img09 sea port.jpg",
    "File:Port of Limassol, Cyprus.jpg",
    "File:Luigi Durand de la Penne in the Port of Limassol, 2024.jpg",
  ],
  "kourion.jpg": [
    "File:Kourion BW 2023-09-22 09-07-20.jpg",
    "File:Theatre Kourion Cyprus.jpg",
    "File:Episkopi 01-2017 img04 Kourion.jpg",
  ],
  "aphrodite.jpg": [
    "File:Petra tou romiou 3.jpg",
    "File:Petra tou romiou 5.jpg",
    "File:Petra tou romiou beach.jpg",
  ],
  "kolossi.jpg": [
    "File:Castillo de Kolossi, Chipre, 2021-12-14, DD 01.jpg",
    "File:Kolossi Castle 01.JPG",
    "File:Castillo de Kolossi, Chipre, 2021-12-14, DD 07.jpg",
  ],
  "troodos.jpg": [
    "File:Eastern side of Troodos Mountains, Cyprus 01.jpg",
    "File:Troodos Mountains from Mt Tripylos, Cyprus.jpg",
  ],
  "wine.jpg": [
    "File:Zenon Winery Vineyards.jpg",
    "File:Zenon Winery Vineyards 3.jpg",
    "File:Vino-cyprus hg.jpg",
  ],
  "coast.jpg": [
    "File:Pomos, Cyprus, view along coast to northeast.jpg",
    "File:Amphitheatre Bay after a storm, Akamas Peninsula, Cyprus.jpg",
    "File:Limassol, Cyprus 2.jpg",
  ],
  "marina.jpg": [
    "File:Limassol 01-2017 img18 Marina.jpg",
    "File:Limassol Marina Cyprus.jpg",
    "File:Limassol Marina, Cyprus.jpg",
  ],
  "old-town.jpg": [
    "File:The Medieval Castle of Limassol.jpg",
    "File:Limassol, Cyprus 2.jpg",
  ],
  "private.jpg": [
    "File:Road in Akamas Peninsula, Cyprus 01.jpg",
    "File:Forest road in Troodos Mountains, Cyprus 02.jpg",
  ],
  "food.jpg": [
    "File:Grilled haloumi cheese in Cyprus.JPG",
    "File:Grilled Halloumi.jpg",
    "File:Vin et gastronomie chypriotes.jpg",
  ],
  "history.jpg": [
    "File:Episkopi 01-2017 img04 Kourion.jpg",
    "File:Tombs of the Kings Paphos Cyprus 17.jpg",
    "File:Columns in Paphos Archaeological Park 2016 Nov 02 (0309).jpg",
  ],
  "castles.jpg": [
    "File:Castillo de Kolossi, Chipre, 2021-12-14, DD 07.jpg",
    "File:The Medieval Castle of Limassol.jpg",
    "File:Kolossi Castle 01.JPG",
  ],
  "mountains.jpg": [
    "File:Troodos Mountains from Mt Tripylos, Cyprus.jpg",
    "File:Eastern side of Troodos Mountains, Cyprus 01.jpg",
  ],
  "village.jpg": [
    "File:OmodosMar152023 02.jpg",
    "File:Omodos Village, Cyprus - panoramio.jpg",
    "File:Kakopetria Village, Cyprus - panoramio.jpg",
    "File:Lefkara view.jpg",
  ],
  "compare.jpg": [
    "File:Amphitheatre Bay after a storm, Akamas Peninsula, Cyprus.jpg",
    "File:Pomos, Cyprus, view along coast to northeast.jpg",
  ],
  "family.jpg": [
    "File:Theatre Kourion Cyprus.jpg",
    "File:Chypre Limassol Lady S Mile Plage - panoramio.jpg",
    "File:Kapparis beach Cyprus (29851990628).jpg",
  ],
  "luxury.jpg": [
    "File:Limassol 01-2017 img18 Marina.jpg",
    "File:Boats in Paphos harbour 2.JPG",
    "File:House of Dionysus, Paphos Archaeological Park, Cyprus (22455055040).jpg",
  ],
  "highlights.jpg": [
    "File:Roca de Afrodita, Chipre, 2021-12-10, DD 65.jpg",
    "File:Petra tou romiou 5.jpg",
    "File:Theatre Kourion Cyprus.jpg",
  ],
  "photography.jpg": [
    "File:Petra Tou Romiou (Rock of the Greek), or Aphrodites Rock (8010193601).jpg",
    "File:Petra tou romiou 3.jpg",
    "File:Kourion BW 2023-09-22 09-07-20.jpg",
  ],
  "beach.jpg": [
    "File:Kapparis beach Cyprus (29851990628).jpg",
    "File:Chypre Limassol Lady S Mile Plage - panoramio.jpg",
    "File:Cliff jumping Nissi beach Cyprus (43006715084).jpg",
  ],
};

const ALLOWED = new Set([
  ...Object.keys(DIRECT_IMAGES),
  ...Object.keys(COMMONS_CANDIDATES),
  "logo-mark.svg",
  "sources.json",
]);

mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function resolveCommonsUrl(fileName) {
  const title = encodeURIComponent(fileName.replace(/ /g, "_"));
  const api = `https://commons.wikimedia.org/w/api.php?action=query&titles=${title}&prop=imageinfo&iiprop=url&iiurlwidth=1920&format=json`;
  const res = await fetch(api, { headers: { "User-Agent": UA } });
  if (!res.ok) return null;
  const data = await res.json();
  const page = Object.values(data.query?.pages ?? {})[0];
  if (!page || page.missing !== undefined) return null;
  const info = page.imageinfo?.[0];
  return info?.thumburl ?? info?.url ?? null;
}

async function downloadUrl(url, attempts = 4) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": UA } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 8000) throw new Error("file too small");
      return buf;
    } catch (e) {
      if (i === attempts - 1) throw e;
      await sleep(1500 + i * 1000);
    }
  }
}

async function downloadDirect(filename, url) {
  const buf = await downloadUrl(url);
  writeFileSync(join(OUT, filename), buf);
  console.log(`✓ ${filename} ← direct`);
}

async function downloadFromCommons(filename, candidates) {
  for (const candidate of candidates) {
    await sleep(1200);
    const url = await resolveCommonsUrl(candidate);
    if (!url) continue;
    try {
      const buf = await downloadUrl(url);
      writeFileSync(join(OUT, filename), buf);
      console.log(`✓ ${filename} ← ${candidate}`);
      return true;
    } catch (e) {
      console.warn(`  failed ${candidate}: ${e.message}`);
    }
  }
  return false;
}

async function main() {
  // Remove leftover Ephesus / Kuşadası orphans
  for (const name of readdirSync(OUT)) {
    if (name === "opt") continue; // optimized derivatives folder
    if (!ALLOWED.has(name)) {
      unlinkSync(join(OUT, name));
      console.log(`removed orphan ${name}`);
    }
  }

  let failed = 0;

  for (const [file, url] of Object.entries(DIRECT_IMAGES)) {
    try {
      await downloadDirect(file, url);
      await sleep(800);
    } catch (e) {
      console.warn(`direct failed ${file}: ${e.message}`);
      const candidates = COMMONS_CANDIDATES[file];
      if (candidates) {
        const ok = await downloadFromCommons(file, candidates);
        if (!ok) failed++;
      } else {
        failed++;
      }
    }
  }

  for (const [file, candidates] of Object.entries(COMMONS_CANDIDATES)) {
    if (DIRECT_IMAGES[file]) continue;
    const ok = await downloadFromCommons(file, candidates);
    if (!ok) failed++;
  }

  const sources = {
    platform: "Wikimedia Commons",
    license: "Various CC licenses — see source URLs on Commons",
    images: Object.entries({ ...DIRECT_IMAGES }).map(([file, url]) => ({
      file,
      url,
    })),
  };
  writeFileSync(join(OUT, "sources.json"), JSON.stringify(sources, null, 2) + "\n");

  if (failed) {
    console.error(`\n${failed} image(s) failed.`);
    process.exit(1);
  }
  console.log(`\nAll ${Object.keys(DIRECT_IMAGES).length} Limassol/Cyprus images ready.`);
}

main();
