import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
const d014 =
  "C:/Users/luist/Documents/Codex/2026-11-23/ladimus-engineering-directive-014-operation-first/outputs/current/";
const d015 =
  "C:/Users/luist/Documents/Codex/2026-11-26/directive-015-open-memory/outputs/current/media/";
const output = "public/images/recall/beta";
await mkdir(output, { recursive: true });
const sources = [
  ...["core", "castle", "sunset", "aurora"].map((x) => [
    d014 + `home-${x}.png`,
    `home-${x}.webp`,
    "9bd9a796d2f1b82f49b69da3939fc22e9f4a8aec",
  ]),
  [
    d015 + "search-red-bicycle.png",
    "search.webp",
    "e476f245f0f039fd24ce66f51ab280f4069df867",
  ],
  [
    d015 + "vision-review.png",
    "vision.webp",
    "e476f245f0f039fd24ce66f51ab280f4069df867",
  ],
  [
    d015 + "analysis-queue.png",
    "queue.webp",
    "e476f245f0f039fd24ce66f51ab280f4069df867",
  ],
  [
    d015 + "processing-settings.png",
    "settings.webp",
    "e476f245f0f039fd24ce66f51ab280f4069df867",
  ],
];
const records = [];
const sha = (b) => createHash("sha256").update(b).digest("hex");
for (const [source, file, commit] of sources) {
  const original = await readFile(source);
  const image = await sharp(original)
    .resize({ width: 720 })
    .webp({ quality: 88 })
    .toBuffer();
  await writeFile(`${output}/${file}`, image);
  records.push({
    file,
    category: "synthetic-test-fixture-render",
    source,
    sourceCommit: commit,
    sourceSha256: sha(original),
    sha256: sha(image),
    bytes: image.length,
    width: 720,
    height: 1600,
    transform: "Resize to 720px wide; WebP quality88; no content edits",
    flagSecureAsserted: true,
  });
}
const original = await readFile(
  "C:/Users/luist/.codex/worktrees/recall-beta-hardening/ladimus-recall/assets/branding/emerald-master.png",
);
if (
  sha(original) !==
  "545f7802ed99314523cad83f834ee2298874f836fe57a8b2c4a00c84c139e6ee"
)
  throw Error("icon source mismatch");
await sharp(original).resize(512, 512).png().toFile(`${output}/icon.png`);
const icon = await readFile(`${output}/icon.png`);
records.push({
  file: "icon.png",
  category: "approved-brand-asset",
  sourceSha256: sha(original),
  sha256: sha(icon),
  bytes: icon.length,
  transform: "Approved 1254x1254 master resized to 512x512; no redesign",
});
const svg = Buffer.from(
  `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="g"><stop stop-color="#1e5138"/><stop offset="1" stop-color="#0a100d"/></radialGradient></defs><rect width="1200" height="630" fill="#0a100d"/><ellipse cx="940" cy="300" rx="430" ry="430" fill="url(#g)"/><path d="M64 90H700" stroke="#375741"/><text x="64" y="190" font-family="Arial" font-size="22" fill="#84edbc" letter-spacing="4">RECALL BY LADIMUS · PUBLIC BETA</text><text x="64" y="290" font-family="Arial" font-size="56" fill="#eff6f0">Some things are too</text><text x="64" y="360" font-family="Arial" font-size="56" fill="#eff6f0">important to forget.</text><text x="64" y="425" font-family="Arial" font-size="24" fill="#b3c8ba">Your private second memory.</text><text x="64" y="520" font-family="Arial" font-size="20" fill="#84edbc">BUILD 30 · ANDROID BETA</text><text x="64" y="571" font-family="Arial" font-size="14" fill="#aebbb6">Synthetic app render · Decorative composition</text></svg>`,
);
await sharp(svg)
  .composite([
    {
      input: await sharp(`${output}/home-core.webp`)
        .resize({ height: 540 })
        .toBuffer(),
      left: 888,
      top: 45,
    },
    {
      input: await sharp(icon).resize(100, 100).toBuffer(),
      left: 732,
      top: 252,
    },
  ])
  .png()
  .toFile(`${output}/social.png`);
const social = await readFile(`${output}/social.png`);
records.push({
  file: "social.png",
  category: "decorative-marketing-composition",
  sources: ["home-core.webp", "icon.png"],
  sha256: sha(social),
  bytes: social.length,
  width: 1200,
  height: 630,
});
await writeFile(
  "docs/recall-build30-media.json",
  JSON.stringify(
    {
      security:
        "Separate authorized QA View.draw probe asserted FLAG_SECURE; production unchanged. All memory content synthetic.",
      homeEquivalence:
        "Home/theme source 9bd9a79 is unchanged in signed e476f24 except three unrelated detail labels; see D014 final-copy-equivalence.json.",
      records,
    },
    null,
    2,
  ),
);
console.log(records.map((r) => ({ file: r.file, bytes: r.bytes })));
