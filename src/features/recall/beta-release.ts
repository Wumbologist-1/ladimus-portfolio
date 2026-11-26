import { recallDownload, type RecallRelease } from "./release";
import hosting from "./beta-verification.json";

export const betaIdentity = {
  version: "0.7.0-qa",
  build: 30,
  platform: "android",
  filename: "recall-0.7.0-first-impression-build30-e476f24-qa-arm64-x86_64.apk",
  bytes: 568268917,
  sha256: "ff41f4da4e088d6be11482cbc89b1aeee68bee5e7c09aefa8bc39ffba9081138",
  minAndroid: "7.0",
  architectures: ["arm64-v8a", "x86_64"],
} as const;
export const betaTag = "v0.7.0-beta.30";
export const betaUrl = `https://github.com/Wumbologist-1/recall-android-releases/releases/download/${betaTag}/${betaIdentity.filename}`;
export const betaCertificate =
  "e28c77cccb4d589fb1963f5159bd9b42fad66637532129d840edd8ecebcd42d5";
export const betaSource = "e476f245f0f039fd24ce66f51ab280f4069df867";
export const betaEvidence = "1d41abfa526741936398606d1b2e49c703c73df2";
const authorization = {
  directive: "015",
  date: "2026-11-26",
  build: 30,
  version: betaIdentity.version,
  sha256: betaIdentity.sha256,
  scope: "public-android-beta",
} as const;
export const betaRelease = {
  ...betaIdentity,
  channel: "public-beta",
  downloadUrl: betaUrl,
  gateA: "green-software-qualified",
  gateB: "pending-founder-hardware",
  sourceCommit: betaSource,
  evidenceCommit: betaEvidence,
  tag: betaTag,
  authorization,
  signature: {
    sha256: betaIdentity.sha256,
    certificateSha256: betaCertificate,
    checkedAt: "2026-11-26",
  },
  hosting,
};
export type BetaRelease = typeof betaRelease;

// D015 authorizes a beta with physical acceptance pending. This is not a Gate B
// waiver represented as a pass. Every identity/proof is bound to this one APK.
export function betaDownload(
  release: BetaRelease = betaRelease,
): string | null {
  if (
    !release ||
    release.channel !== "public-beta" ||
    release.downloadUrl !== betaUrl ||
    release.tag !== betaTag
  )
    return null;
  if (
    Object.entries(betaIdentity).some(
      ([key, value]) =>
        JSON.stringify((release as unknown as Record<string, unknown>)[key]) !==
        JSON.stringify(value),
    )
  )
    return null;
  if (
    release.gateA !== "green-software-qualified" ||
    release.gateB !== "pending-founder-hardware" ||
    release.sourceCommit !== betaSource ||
    release.evidenceCommit !== betaEvidence
  )
    return null;
  if (JSON.stringify(release.authorization) !== JSON.stringify(authorization))
    return null;
  const signature = release.signature,
    proof = release.hosting;
  if (
    !signature ||
    signature.sha256 !== betaIdentity.sha256 ||
    signature.certificateSha256 !== betaCertificate ||
    !Number.isFinite(Date.parse(signature.checkedAt))
  )
    return null;
  if (
    !proof ||
    proof.tag !== betaTag ||
    !Number.isSafeInteger(proof.releaseId) ||
    proof.releaseId !== 459816753 ||
    !Number.isSafeInteger(proof.assetId) ||
    proof.assetId !== 797359226 ||
    proof.hostedDigest !== `sha256:${betaIdentity.sha256}` ||
    proof.hostedBytes !== betaIdentity.bytes ||
    proof.completeAnonymousStream !== true ||
    proof.httpStatus !== 200 ||
    proof.publicHeadStatus !== 200 ||
    proof.verificationMethod !== "single-response-anonymous-stream" ||
    proof.payloadRequests !== 1 ||
    proof.authentication !== false ||
    proof.cookies !== false ||
    proof.storedApkCopies !== 0 ||
    proof.workflowRunId !== 45886454718 ||
    proof.workflowCommit !== "cc55ed979d2daf9e120c823a70f46cbabbfacd23"
  )
    return null;
  return recallDownload({
    ...release,
    publicDownloadApproved: true,
    releaseGatesApproved: true,
    publicQaAuthorization: null,
    signatureVerification: signature,
    assetVerification: proof as RecallRelease["assetVerification"],
  } as RecallRelease).href;
}
