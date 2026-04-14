/**
 * Downloads all storefront / seed images into client/public/images.
 * Retries alternate URLs if Unsplash returns an error page.
 * Run from repo root: npm run images
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, "..", "client", "public", "images");

const u = (photo, w = 1600) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=max&w=${w}&q=85`;

/** @type {Record<string, string[]>} */
const IMAGES = {
  "hero-movement.jpg": [
    u("photo-1524592094714-0f0654e20314", 2400),
    u("photo-1547996160-81dfa63595aa", 2400),
    u("photo-1522312346375-d1a52e2b99b3", 2400),
  ],
  "about-watch.jpg": [
    u("photo-1434056886845-dac89ffe9b56"),
    u("photo-1523170335258-f5b1189183ff"),
    u("photo-1547996160-81dfa63595aa"),
  ],
  "royal-oak-offshore.jpg": [
    u("photo-1587836374828-4dbafa94cf0e"),
    u("photo-1526045431048-f857369baa09"),
    u("photo-1612817283662-36f7f79fcdd9"),
  ],
  "rolex-sub.jpg": [u("photo-1547996160-81dfa63595aa")],
  "omega-speed.jpg": [u("photo-1524592094714-0f0654e20314")],
  "patek-nautilus.jpg": [u("photo-1522312346375-d1a52e2b99b3")],
  "patek-calatrava.jpg": [u("photo-1434056886845-dac89ffe9b56")],
  "vc-overseas.jpg": [u("photo-1495856458515-0637185db551")],
  "vc-patrimony.jpg": [
    u("photo-1533139502658-0198f920d3e8"),
    u("photo-1495856458515-0637185db551"),
    u("photo-1434056886845-dac89ffe9b56"),
  ],
  "rolex-daytona.jpg": [u("photo-1594534475808-b18fc33b045e"), u("photo-1547996160-81dfa63595aa")],
  "rolex-gmt.jpg": [
    u("photo-1612817283662-36f7f79fcdd9"),
    u("photo-1547996160-81dfa63595aa"),
    u("photo-1611652022419-a9419f74343d"),
  ],
  "omega-seamaster.jpg": [
    u("photo-1623998021446-45cd9b269c95"),
    u("photo-1524592094714-0f0654e20314"),
    u("photo-1526045431048-f857369baa09"),
  ],
  "royal-oak-watch.jpg": [
    u("photo-1619143816904-977e0c8e3419", 2000),
    u("photo-1559120724-8f2922383f5c", 2000),
    u("photo-1611652022419-a9419f74343d", 2000),
  ],
  "royal-oak-dial.jpg": [
    u("photo-1523170335258-f5b1189183ff", 2000),
    u("photo-1434056886845-dac89ffe9b56", 2000),
    u("photo-1524592094714-0f0654e20314", 2000),
  ],
  "patek-aquanaut.jpg": [u("photo-1620626011081-21d343d8b3c6"), u("photo-1522312346375-d1a52e2b99b3")],
  "omega-po.jpg": [u("photo-1526045431048-f857369baa09")],
  "ap-code.jpg": [u("photo-1609587312208-cea54be969e7"), u("photo-1611652022419-a9419f74343d")],
  "vc-historiques.jpg": [
    u("photo-1612817283662-36f7f79fcdd9"),
    u("photo-1547996160-81dfa63595aa"),
    u("photo-1524592094714-0f0654e20314"),
  ],
};

const MIN_BYTES = 4000;

async function fetchFirstGood(urls) {
  for (const url of urls) {
    try {
      const res = await fetch(url, { redirect: "follow", headers: { Accept: "image/*" } });
      const buf = Buffer.from(await res.arrayBuffer());
      if (res.ok && buf.length >= MIN_BYTES) {
        return { buf, url };
      }
    } catch {
      /* try next */
    }
  }
  return null;
}

fs.mkdirSync(outDir, { recursive: true });

let failed = false;
for (const [filename, urls] of Object.entries(IMAGES)) {
  process.stdout.write(`${filename}… `);
  const result = await fetchFirstGood(urls);
  if (!result) {
    console.error("FAILED (no valid source)");
    failed = true;
    continue;
  }
  fs.writeFileSync(path.join(outDir, filename), result.buf);
  console.log(`${(result.buf.length / 1024).toFixed(1)} KB`);
}

if (failed) {
  console.error("Some images failed. Check your network or URLs.");
  process.exit(1);
}
console.log("Done.", outDir);
