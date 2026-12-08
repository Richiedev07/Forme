// Regenerates every static FORME logo file from src/lib/brand-geometry.mjs.
// Run with:  npm run brand
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { APP_ICON, ICON, WORDMARK } from "../src/lib/brand-geometry.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "brand");
mkdirSync(outDir, { recursive: true });

const NS = 'xmlns="http://www.w3.org/2000/svg"';

function wordmarkInner(color, clipId) {
  const c = WORDMARK.clip;
  return (
    `<defs><clipPath id="${clipId}"><rect x="${c.x}" y="${c.y}" width="${c.width}" height="${c.height}"/></clipPath></defs>` +
    `<g fill="none" stroke="${color}" stroke-width="${WORDMARK.stroke}" stroke-linejoin="miter" stroke-miterlimit="10" clip-path="url(#${clipId})">` +
    `<path d="${WORDMARK.letters}"/>` +
    WORDMARK.ring.map((d) => `<path d="${d}"/>`).join("") +
    `</g>`
  );
}

function iconInner(color) {
  return (
    `<g fill="none" stroke="${color}" stroke-width="${ICON.stroke}">` +
    ICON.arcs.map((d) => `<path d="${d}"/>`).join("") +
    `</g>`
  );
}

function wordmarkSvg(color) {
  const { width, height } = WORDMARK;
  return `<svg ${NS} viewBox="0 0 ${width} ${height}" width="${width * 4}" height="${height * 4}" role="img" aria-label="FORME"><title>FORME</title>${wordmarkInner(color, "c")}</svg>\n`;
}

function iconSvg(color) {
  return `<svg ${NS} viewBox="0 0 ${ICON.box} ${ICON.box}" width="192" height="192" role="img" aria-label="FORME"><title>FORME</title>${iconInner(color)}</svg>\n`;
}

function stackedSvg(color) {
  const w = WORDMARK.width;
  const h = ICON.box + 20 + WORDMARK.height;
  const ix = (w - ICON.box) / 2;
  return (
    `<svg ${NS} viewBox="0 0 ${w} ${h}" width="${w * 4}" height="${h * 4}" role="img" aria-label="FORME"><title>FORME</title>` +
    `<g transform="translate(${ix} 0)">${iconInner(color)}</g>` +
    `<g transform="translate(0 ${ICON.box + 20})">${wordmarkInner(color, "c")}</g></svg>\n`
  );
}

function appIconSvg(rounded = true) {
  const a = APP_ICON;
  return (
    `<svg ${NS} viewBox="0 0 ${a.box} ${a.box}" width="512" height="512" role="img" aria-label="FORME"><title>FORME</title>` +
    `<rect width="${a.box}" height="${a.box}" rx="${rounded ? a.radius : 0}" fill="#000"/>` +
    `<g fill="none" stroke="#fff" stroke-width="${a.stroke}">${a.arcs.map((d) => `<path d="${d}"/>`).join("")}</g></svg>\n`
  );
}

const files = {
  "forme-wordmark-on-light.svg": wordmarkSvg("#000000"),
  "forme-wordmark-on-dark.svg": wordmarkSvg("#ffffff"),
  "forme-wordmark-mono.svg": wordmarkSvg("currentColor"),
  "forme-icon-on-light.svg": iconSvg("#000000"),
  "forme-icon-on-dark.svg": iconSvg("#ffffff"),
  "forme-stacked-on-light.svg": stackedSvg("#000000"),
  "forme-stacked-on-dark.svg": stackedSvg("#ffffff"),
  "forme-app-icon.svg": appIconSvg(),
  "forme-app-icon-square.svg": appIconSvg(false),
};

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(join(outDir, name), svg);
}
writeFileSync(join(root, "src", "app", "icon.svg"), appIconSvg());

console.log(`Wrote ${Object.keys(files).length} logo files to public/brand and the favicon to src/app/icon.svg`);
