import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { recallDownload } from "../src/features/recall/release.ts";
const require = createRequire(import.meta.url);
function load(path, stubs = {}) {
  const mod = { exports: {} };
  new Function(
    "require",
    "module",
    "exports",
    ts.transpileModule(readFileSync(path, "utf8"), {
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        module: ts.ModuleKind.CommonJS,
      },
    }).outputText,
  )(
    (id) =>
      id in stubs
        ? stubs[id]
        : id.endsWith(".module.css")
          ? { default: {} }
          : require(id),
    mod,
    mod.exports,
  );
  return mod.exports;
}
const hosting = JSON.parse(
  readFileSync("src/features/recall/beta-verification.json", "utf8"),
);
const data = load("src/features/recall/beta-release.ts", {
  "./release": { recallDownload },
  "./beta-verification.json": {default: hosting},
});
const { betaRelease, betaDownload, betaUrl } = data;
const copy = () => structuredClone(betaRelease);
test("only exact authorized Build31 is a public beta while Gate B stays pending", () => {
  assert.equal(betaDownload(), betaUrl);
  assert.equal(betaRelease.gateB, "pending-founder-hardware");
  assert.equal(betaRelease.authorization.directive, "017");
  assert.equal(betaRelease.build, 31);
  assert.equal(hosting.completeAnonymousStream, true);
  assert.equal(hosting.hostedDigest, "sha256:" + betaRelease.sha256);
});
for (const [key, value] of [
  ["build", 29],
  ["version", "0.7.0"],
  ["platform", "ios"],
  ["filename", "other.apk"],
  ["bytes", 1],
  ["sha256", "a".repeat(64)],
  ["minAndroid", "6.0"],
  ["architectures", ["arm64-v8a"]],
  ["downloadUrl", "https://example.test/a.apk"],
  ["tag", "v0.7.0-qa.29"],
  ["channel", "public-qa"],
  ["gateA", "pending"],
  ["gateB", "passed"],
  ["sourceCommit", "b".repeat(40)],
  ["evidenceCommit", "b".repeat(40)],
  ["qaSourceCommit", "b".repeat(40)],
  ["authorization", null],
  ["hosting", null],
  ["signature", null],
])
  test("Build31 substitution fails closed: " + key, () =>
    assert.equal(betaDownload({ ...copy(), [key]: value }), null),
  );
for (const [key, value] of [
  ["url", "https://example.test/a.apk"],
  ["filename", "old.apk"],
  ["bytes", 1],
  ["sha256", "a".repeat(64)],
  ["version", "0.6.0-qa"],
  ["build", 29],
  ["checkedAt", "invalid"],
  ["access", "restricted"],
  ["tag", "v0.7.0-qa.29"],
  ["releaseId", 0],
  ["assetId", 0],
  ["hostedDigest", "sha256:" + "b".repeat(64)],
  ["hostedBytes", 1],
  ["completeAnonymousStream", false],
  ["httpStatus", 206],
  ["publicHeadStatus", 403],
  ["verificationMethod", "unverified"],
  ["payloadRequests", 0],
  ["authentication", true],
  ["cookies", true],
  ["storedApkCopies", 1],
  ["workflowRunId", 1],
  ["workflowCommit", "wrong"],
  ["workflowConclusion", "failure"],
  ["releaseId", 459816754],
  ["assetId", 797359227],
])
  test("missing/mismatched hosting evidence fails closed: " + key, () =>
    assert.equal(
      betaDownload({ ...copy(), hosting: { ...hosting, [key]: value } }),
      null,
    ),
  );
for (const [key, value] of [
  ["sha256", "a".repeat(64)],
  ["certificateSha256", "b".repeat(64)],
  ["checkedAt", "invalid"],
])
  test("signature proof fails closed: " + key, () =>
    assert.equal(
      betaDownload({
        ...copy(),
        signature: { ...betaRelease.signature, [key]: value },
      }),
      null,
    ),
  );
for (const key of ["directive", "date", "version", "build", "sha256", "scope", "phase"])
  test("identity-bound beta authorization cannot be altered: " + key, () =>
    assert.equal(
      betaDownload({
        ...copy(),
        authorization: { ...betaRelease.authorization, [key]: "other" },
      }),
      null,
    ),
  );
const historical = load("src/features/recall/continuum-release.ts", {
  "./release": { recallDownload },
});
test("Build29 remains available but cannot authorize Build31", () => {
  assert.ok(historical.continuumDownload());
  assert.equal(betaDownload(historical.continuumRelease), null);
  assert.equal(
    betaDownload({
      ...copy(),
      hosting: historical.continuumRelease.assetVerification,
    }),
    null,
  );
});
const photo = ({ src, alt, ...props }) =>
  React.createElement("img", {
    src,
    alt,
    width: props.width,
    height: props.height,
  });
const theme = load("src/features/recall/beta-themes.tsx", {
  "next/image": { default: photo },
});
const profile = load("src/config/site.ts");
const feedback = load("src/features/recall/beta-feedback.tsx", {
  "@/config/site": profile,
  "./beta-release": data,
});
const stubs = {
  "next/image": { default: photo },
  "@/components/ui/section": {
    Section: ({ children, ...props }) =>
      React.createElement("section", props, children),
  },
  "@/features/recall/beta-themes": theme,
  "@/features/recall/beta-feedback": feedback,
  "@/features/recall/beta-release": data,
  "@/features/recall/continuum-release": historical,
  "@/features/recall/platinum-release": load(
    "src/features/recall/platinum-release.ts",
    { "./release": { recallDownload } },
  ),
};
const page = load("src/app/projects/recall/page.tsx", stubs);
test("rendered launch page has direct verified CTA, real media, all chapters, guides and feedback", () => {
  const html = renderToStaticMarkup(React.createElement(page.default));
  for (const text of [
    "PUBLIC BETA",
    "Some things are too important",
    "Download Recall Beta for Android",
    "beta31/home.webp",
    "save-attachment.webp",
    "image-viewer.webp",
    "Operation Frictionless",
    "search.webp",
    "vision.webp",
    "Ladimus Core",
    "Castle Night",
    "Pixel Sunset",
    "Aurora Vault",
    "Built one memory",
    "Platinum Ascension",
    "Project Convergence",
    "Project Continuum",
    "First Impression",
    "Public beta · The opening",
    "How to Install",
    "0.7.0-qa / 31",
    "Do not uninstall Recall or clear app data",
    "Gate B acceptance remains pending",
    "No GitHub account",
    "Open feedback email",
    "Copy email",
    "optional",
    "Google Play migration is not promised",
  ])
    assert.ok(html.includes(text), text);
  assert.ok(html.indexOf(betaUrl) < html.indexOf(historical.continuumUrl));
  assert.ok(!html.includes("Founder QA"));
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(ids.includes(id), id);
});
test("rendered page removes every Build31 APK link when verification fails", () => {
  const disabled = load("src/app/projects/recall/page.tsx", {
    ...stubs,
    "@/features/recall/beta-release": { ...data, betaDownload: () => null },
  });
  const html = renderToStaticMarkup(React.createElement(disabled.default));
  assert.ok(!html.includes(betaUrl));
  assert.ok(html.includes("verification is incomplete"));
});
test("feedback has the approved public address, useful optional template and no collection endpoint", () => {
  const html = renderToStaticMarkup(React.createElement(feedback.BetaFeedback));
  assert.ok(html.includes(profile.profile.email));
  const href = html
    .match(/href="(mailto:[^"]+subject=[^"]+body=[^"]+)"/)[1]
    .replaceAll("&amp;", "&");
  const url = new URL(href);
  assert.equal(url.pathname, profile.profile.email);
  assert.match(url.searchParams.get("body"), /Device \/ Android version/);
  assert.match(url.searchParams.get("body"), /Build 31/);
  assert.match(url.searchParams.get("body"), /reproduction steps/);
  assert.ok(!html.includes("<form"));
  assert.ok(html.includes("Nothing is submitted by this page"));
});
test("theme selector exposes four native keyboard buttons and loads only selected screen", () => {
  const html = renderToStaticMarkup(React.createElement(theme.BetaThemes));
  assert.equal((html.match(/aria-pressed="true"/g) || []).length, 1);
  assert.equal((html.match(/<button/g) || []).length, 4);
  assert.ok(html.includes("home-core.webp"));
  assert.ok(!html.includes("home-castle.webp"));
});
test("optimized media hashes and provenance match actual assets", () => {
  const proof = JSON.parse(
    readFileSync("docs/recall-build30-media.json", "utf8"),
  );
  for (const record of proof.records) {
    const file = readFileSync("public/images/recall/beta/" + record.file);
    assert.equal(
      createHash("sha256").update(file).digest("hex"),
      record.sha256,
    );
    assert.equal(file.length, record.bytes);
    assert.ok(file.length < 500000);
    assert.ok(record.category);
  }
  assert.equal(proof.records.length, 10);
});
test("SEO uses public beta identity, canonical path, approved icon and landscape social image", () => {
  assert.match(page.metadata.title, /Public Android Beta/);
  assert.equal(page.metadata.alternates.canonical, "/projects/recall");
  assert.equal(page.metadata.twitter.card, "summary_large_image");
  assert.equal(page.metadata.openGraph.images[0].width, 1200);
  assert.match(page.metadata.icons.icon, /beta\/icon.png/);
});

test("Build30 historical proof cannot enable the current Build31 download", () => {
  const old = JSON.parse(readFileSync("docs/build30-distribution/release-binding.json", "utf8"));
  assert.equal(old.historicalOnly, true);
  assert.equal(betaDownload({...copy(), hosting: old.verification}), null);
  assert.equal(betaDownload({...copy(), build: 30}), null);
});
test("every mandatory hosting proof field must be present", () => {
  for (const key of Object.keys(hosting)) {
    if (["seconds", "workflowUrl"].includes(key)) continue;
    const proof = {...hosting}; delete proof[key];
    assert.equal(betaDownload({...copy(), hosting: proof}), null, key);
  }
});
test("Build31 media remains bound to authentic captures and the exact APK", () => {
  const proof = JSON.parse(readFileSync("docs/recall-build31-media.json", "utf8"));
  assert.equal(proof.apkSha256, betaRelease.sha256);
  assert.equal(proof.flagSecurePreserved, true);
  assert.equal(proof.records.length, 6);
  for (const record of proof.records) {
    const bytes = readFileSync("public/images/recall/beta31/" + record.file);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), record.sha256);
    assert.equal(bytes.length, record.bytes);
    assert.ok(bytes.length < 500000);
    assert.ok(record.sourceSha256 && record.category);
  }
});
