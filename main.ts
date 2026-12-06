import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi froze the baby monitor at 2:13 a.m. on one peaceful frame, so now I check breathing in person like unpaid night staff.";

const MAX_ENTRY_CHARS = 180;

if (LINE.length < 1 || LINE.length > MAX_ENTRY_CHARS) {
  throw new Error(
    `Entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
