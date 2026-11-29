import { recallDownload, type RecallRelease } from "./release";
import hosting from "./beta-verification.json";

export const betaIdentity = {
  version: "0.7.0-qa",
  build: 31,
  platform: "android",
  filename: "recall-0.7.0-frictionless-build31-459b4ec-qa-arm64-x86_64.apk",
  bytes: 568318854,
  sha256: "69c7fe9ee0d5c9ff48312e314bfee3c62cb84c3bc242acf4564e80d863889d0b",
  minAndroid: "7.0",
  architectures: ["arm64-v8a", "x86_64"],
} as const;
export const betaTag = "v0.7.0-beta.31";
export const betaUrl = `https://github.com/Wumbologist-1/recall-android-releases/releases/download/${betaTag}/${betaIdentity.filename}`;
export const betaCertificate =
  "e28c77cccb4d589fb1963f5159bd9b42fad66637532129d840edd8ecebcd42d5";
export const betaSource = "459b4ecf3f185975c0e6a09c1da1586e23a82343";
export const betaEvidence = "cba5a60e82a6ca4492bc0bbd8b89ad45aa82bebd";
export const betaQaSource = "29cb2fd3cbf510b3747a7786f402b9e03a9e1b1c";
const authorization = {
  directive: "017",
  date: "2026-11-29",
  build: 31,
  version: betaIdentity.version,
  sha256: betaIdentity.sha256,
  scope: "public-android-beta",
  phase: "pre-announcement",
} as const;
export const betaRelease = {
  ...betaIdentity,
  channel: "public-beta",
  downloadUrl: betaUrl,
  gateA: "green-software-qualified",
  gateB: "pending-founder-hardware",
  sourceCommit: betaSource,
  evidenceCommit: betaEvidence,
  qaSourceCommit: betaQaSource,
  tag: betaTag,
  authorization,
  signature: {
    sha256: betaIdentity.sha256,
    certificateSha256: betaCertificate,
    checkedAt: "2026-11-29",
  },
  hosting,
};
export type BetaRelease = typeof betaRelease;

// D017 authorizes a beta with physical acceptance pending. This is not a Gate B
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
    release.evidenceCommit !== betaEvidence ||
    release.qaSourceCommit !== betaQaSource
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
    proof.releaseId !== 462664330 ||
    !Number.isSafeInteger(proof.assetId) ||
    proof.assetId !== 809874577 ||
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
    proof.workflowRunId !== 46310322505 ||
    proof.workflowCommit !== "1e97c79b65d13448888819e2efb254e2bd11cae4" ||
    proof.workflowConclusion !== "success"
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
