import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

// Exact existing public derivatives. This is not a folder-wide permission.
export const APPROVED_PUBLIC_ASSETS = Object.freeze({
  "public/brand/eventsible-logo.png": "1c89688852a8322afbee030ec60a964cfe9b82c67577104e92297a56bd6e0af0",
  "public/media/real/eventsible-team.jpg": "ab94da092ca028c1d7ce1fd518959044c538e9531c8a7dfab8789a54025e1ed6",
  "public/media/real/eventsible-outdoor-event.jpg": "6662e48fe6c8fdc7c994ac8cdc73fe3034747f9e65f25d53987ce961d32a8ead",
  "public/media/real/eventsible-custom-creations.jpg": "a216f9b5d0732d4c11678bbb7b67f7db8570c86cef4ce0456c89519d26350f7e",
  "public/media/real/eventsible-event-setup.jpg": "b66656c74cf05d05aa48f7f0337fb45b8b548f3c6a8b5cb5a510057f530948ab",
});
const hash = (file) => crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
export function verifyApprovedPublicAssets(root) {
  for (const [file, expected] of Object.entries(APPROVED_PUBLIC_ASSETS)) {
    if (hash(path.join(root, file)) !== expected) throw Error("Approved public asset checksum mismatch: " + file);
  }
}
export function isApprovedPublicBuildAsset(file) {
  const normalized = file.replaceAll("\\", "/");
  return Object.entries(APPROVED_PUBLIC_ASSETS).some(([source, expected]) =>
    normalized.endsWith("/" + source.slice(7)) && hash(file) === expected,
  );
}
