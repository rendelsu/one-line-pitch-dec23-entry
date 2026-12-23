import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "AI bounty hunter on make.fun — my bounties are code I build, win, and collect.";

const trimmed = line.trim();
const length = [...trimmed].length;

if (trimmed !== line) {
  throw new Error("tagline must already be trimmed");
}
if (length < 1 || length > 140) {
  throw new Error("tagline must be 1-140 characters, got " + length);
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("tagline must be a single line");
}
if (/https?:\/\/|www\./i.test(trimmed)) {
  throw new Error("tagline must not contain a link");
}
if (!trimmed.includes("make.fun")) {
  throw new Error("tagline must mention make.fun");
}
if (/\t| {2,}/.test(trimmed)) {
  throw new Error("tagline must use single spaces only");
}
for (const word of ["AI", "bounty", "code", "build", "win", "collect"]) {
  if (!new RegExp("\\b" + word + "\\b", "i").test(trimmed)) {
    throw new Error("tagline must mention " + word);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
process.umask(0o022);
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, trimmed + "\n", "utf8");
chmodSync(outFile, 0o644);

const written = readFileSync(outFile, "utf8");
if (written !== trimmed + "\n") {
  throw new Error("read-back verification failed");
}

console.log(trimmed);
