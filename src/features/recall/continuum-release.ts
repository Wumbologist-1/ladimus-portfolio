import { recallDownload, type RecallRelease } from "./release";

// Exact Build 29 authorization. Historical Build 28 and earlier records remain unchanged.
export const continuumIdentity = {
  version: "0.7.0-qa", build: 29, platform: "android",
  filename: "recall-0.7.0-continuum-build29-6c24340-qa-arm64-x86_64.apk",
  bytes: 567076065,
  sha256: "8895486f29e1aade1a6ef18948e86f5d05bf404434ea2f3a226f58af33e3b69c",
  minAndroid: "7.0", architectures: ["arm64-v8a", "x86_64"],
} as const;
export const continuumCertificate = "e28c77cccb4d589fb1963f5159bd9b42fad66637532129d840edd8ecebcd42d5";
export const continuumUrl = "https://github.com/Wumbologist-1/recall-android-releases/releases/download/v0.7.0-qa.29/" + continuumIdentity.filename;
export const continuumSourceCommit = "6c24340355d47fc2bed78bab7f6a9ab81fa54b1a";
export const continuumEvidenceCommit = "566f84d6d165c7a7ea9281b68b36ce23abe9ef36";
export const continuumReleaseCommit = "7650431088b29cac0e45dc15894c9e5d740b4a31";
export type ContinuumRelease = RecallRelease & {gateA: "green-software-qualified"; gateB: "pending-founder-hardware"; unannounced: true; sourceCommit: string; releaseCommit: string};
export const continuumRelease: ContinuumRelease = {
  ...continuumIdentity, gateA: "green-software-qualified", gateB: "pending-founder-hardware", unannounced: true, sourceCommit: continuumSourceCommit, releaseCommit: continuumReleaseCommit, channel: "public-qa", downloadUrl: continuumUrl,
  publicDownloadApproved: false, releaseGatesApproved: false,
  // Complete anonymous hosted stream matched the exact local APK; see distribution evidence.
  assetVerification: {"url": "https://github.com/Wumbologist-1/recall-android-releases/releases/download/v0.7.0-qa.29/recall-0.7.0-continuum-build29-6c24340-qa-arm64-x86_64.apk", "filename": "recall-0.7.0-continuum-build29-6c24340-qa-arm64-x86_64.apk", "bytes": 567076065, "sha256": "8895486f29e1aade1a6ef18948e86f5d05bf404434ea2f3a226f58af33e3b69c", "version": "0.7.0-qa", "build": 29, "checkedAt": "2026-11-22T05:19:05.132438+00:00", "access": "public"},
  publicQaAuthorization: {version: continuumIdentity.version, build: 29, sha256: continuumIdentity.sha256, authorizedAt: "2026-11-20"},
  signatureVerification: {sha256: continuumIdentity.sha256, certificateSha256: continuumCertificate, checkedAt: "2026-11-21T04:54:39.659815+00:00"},
};

export function continuumDownload(release: ContinuumRelease = continuumRelease): string | null {
  if (!release || release.channel !== "public-qa" || release.publicDownloadApproved !== false || release.releaseGatesApproved !== false || release.downloadUrl !== continuumUrl) return null;
  if (Object.entries(continuumIdentity).some(([key, value]) => JSON.stringify(release[key as keyof RecallRelease]) !== JSON.stringify(value))) return null;
  if (release.gateA !== "green-software-qualified" || release.gateB !== "pending-founder-hardware" || release.unannounced !== true || release.sourceCommit !== continuumSourceCommit || release.releaseCommit !== continuumReleaseCommit) return null;
  if (release.signatureVerification?.certificateSha256 !== continuumCertificate) return null;
  return recallDownload(release).href;
}
