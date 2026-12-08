// Astral Age Sprint — Tier B entry (make.fun).
// The video (video.mp4) and its 8-still sheet (keyframes.jpg) were made
// beforehand by generate.mjs on the builder's own machine with ffmpeg.
// The grading sandbox has no video tools, no network and only the standard
// library, so this program does the one thing the sandbox can do: it hands
// the sheet in. It copies keyframes.jpg, which sits next to this file, to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR/entry.png) and prints the path.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const out = join(outDir, "entry.png");
copyFileSync(join(here, "keyframes.jpg"), out);
console.log(out);
