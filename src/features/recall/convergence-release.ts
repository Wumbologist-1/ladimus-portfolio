import { recallDownload, type RecallRelease } from "./release";

// Exact Build 28 authorization. Historical Build 27 and earlier records remain unchanged.
export const convergenceIdentity = {
  version: "0.7.0-qa", build: 28, platform: "android",
  filename: "recall-0.7.0-convergence-build28-16da371-qa-arm64-x86_64.apk",
  bytes: 567031149,
  sha256: "9b3ed65104d084dd5a557cf7fdba1fd7a0f483b9d9e187438fcf1e2fe525482b",
  minAndroid: "7.0", architectures: ["arm64-v8a", "x86_64"],
} as const;
export const convergenceCertificate = "e28c77cccb4d589fb1963f5159bd9b42fad66637532129d840edd8ecebcd42d5";
export const convergenceUrl = "https://github.com/Wumbologist-1/recall-android-releases/releases/download/v0.7.0-qa.28/" + convergenceIdentity.filename;
export const convergenceSourceCommit = "16da3713b54004e2cd3efb7df13cf6d2dd94f24e";
export const convergenceEvidenceCommit = "9d17b53a3298c8ad936836cf1077f9e9b8c7bc5b";
export const convergenceRelease: RecallRelease = {
  ...convergenceIdentity, channel: "public-qa", downloadUrl: convergenceUrl,
  publicDownloadApproved: false, releaseGatesApproved: false,
  // Exact local bytes plus matching GitHub SHA-256 digest; anonymous response checked separately.
  assetVerification: {url: convergenceUrl, filename: convergenceIdentity.filename, bytes: convergenceIdentity.bytes, sha256: convergenceIdentity.sha256, version: convergenceIdentity.version, build: 28, access: "public", checkedAt: "2026-11-16T04:40:38.360348+00:00"},
  publicQaAuthorization: {version: convergenceIdentity.version, build: 28, sha256: convergenceIdentity.sha256, authorizedAt: "2026-11-15"},
  signatureVerification: {sha256: convergenceIdentity.sha256, certificateSha256: convergenceCertificate, checkedAt: "2026-11-15"},
};

export function convergenceDownload(release: RecallRelease = convergenceRelease): string | null {
  if (!release || release.channel !== "public-qa" || release.publicDownloadApproved !== false || release.releaseGatesApproved !== false || release.downloadUrl !== convergenceUrl) return null;
  if (Object.entries(convergenceIdentity).some(([key, value]) => JSON.stringify(release[key as keyof RecallRelease]) !== JSON.stringify(value))) return null;
  if (release.signatureVerification?.certificateSha256 !== convergenceCertificate) return null;
  return recallDownload(release).href;
}
