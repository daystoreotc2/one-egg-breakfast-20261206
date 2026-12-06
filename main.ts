// u-mfnakmal-one-egg-one-legendary-breakfast-92906f22:
// "One Egg, One Legendary Breakfast".
//
// What this program does: it takes the picture of the finished dish
// stored next to it (entry.png) and places an exact copy at the
// grader's output path. Nothing is drawn at run time and nothing is
// fetched: the picture was composed before submission, so two runs
// of this program always produce the same bytes.
//
// The dish: a tornado omelette — one egg swirled into silky ribbons —
// draped over steamed rice with demi-glace and scallions, shot from
// above in warm morning light. One egg, stretched by plain kitchen
// ingredients into something worth photographing.
//
// To try it locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(OUT_DIR, "entry.png");

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

main();

function main(): void {
  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);
  const problems = validate(TARGET);
  const size = statSync(TARGET).size;
  const dims = dimensions(TARGET);
  const dimsText = dims === null ? "unknown size" : `${dims.width}x${dims.height}`;
  console.log(`wrote ${TARGET} (${size} bytes, ${dimsText})`);
  if (problems.length > 0) {
    for (const problem of problems) console.error(problem);
    throw new Error(`entry.png fails the gate: ${problems.join("; ")}`);
  }
}

// Read the picture's dimensions out of its header. PNG carries them in the
// IHDR chunk; JPEG carries them in the first frame marker (SOF0/SOF2).
function dimensions(path: string): { width: number; height: number } | null {
  const head = readFileSync(path).subarray(0, 65536);
  if (head.subarray(0, 8).equals(PNG_MAGIC) && head.length >= 24) {
    return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
  }
  if (head[0] === 0xff && head[1] === 0xd8) {
    let pos = 2;
    while (pos + 9 < head.length) {
      if (head[pos] !== 0xff) break;
      const marker = head[pos + 1];
      const length = head.readUInt16BE(pos + 2);
      if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
        return { height: head.readUInt16BE(pos + 5), width: head.readUInt16BE(pos + 7) };
      }
      pos += 2 + length;
    }
  }
  return null;
}

// The same limits the competition's gate applies, checked here so a bad
// picture fails loudly on my machine instead of silently on the server.
function validate(path: string): string[] {
  const problems: string[] = [];
  const bytes = statSync(path).size;
  const head = readFileSync(path).subarray(0, 8);
  const isPng = head.equals(PNG_MAGIC);
  const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  if (!isPng && !isJpeg) problems.push("entry.png is neither PNG nor JPEG");
  if (bytes > MAX_BYTES) problems.push(`entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
  const size = dimensions(path);
  if (size === null) {
    problems.push("could not read entry.png dimensions");
  } else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    problems.push(`entry.png is ${size.width}x${size.height} px (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  return problems;
}
