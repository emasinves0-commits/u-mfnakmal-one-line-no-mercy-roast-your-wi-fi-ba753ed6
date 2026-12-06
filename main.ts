// Entrypoint for the make.fun bounty "One Line, No Mercy: Roast Your Wi-Fi".
//
// The whole entry is a single word — "ghosting" — because that is exactly
// what home Wi-Fi does: it is right there, warm and present, and then it
// vanishes mid-sentence without a word of explanation, only to reappear
// later acting like nothing happened.
//
// This program writes that one word to the grader's output directory.
// It uses node:fs only, so it runs identically under node (with
// --experimental-strip-types) and under bun.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_WORD = "ghosting";

function resolveOutputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) {
    return join(dir, "entry.txt");
  }
  return "/output/entry.txt";
}

function main(): void {
  const outPath = resolveOutputPath();
  const outDir = outPath.slice(0, outPath.lastIndexOf("/")) || "/";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY_WORD, "utf8");
  // writeFileSync's mode option is clipped by umask (0644 can land as 0640),
  // so set the permissions explicitly after the write.
  chmodSync(outPath, 0o644);
  // Log the byte count and mode so a grader log alone proves the write
  // landed with the exact single word, nothing more.
  console.log(
    `wrote "${ENTRY_WORD}" (${ENTRY_WORD.length} bytes, mode 0644) to ${outPath}`,
  );
}

main();
