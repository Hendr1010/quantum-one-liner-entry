// Entry for make.fun's "Quantum One-Liner Sprint" bounty.
//
// One funny line, spoken by a quantum computer: brilliant while nobody is
// watching, collapsing into the dullest office artefact the moment someone
// looks. The program checks the line against the bounty gate, writes it to
// /output/entry.txt, then reads the file back and checks the exact bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "I was brilliant in superposition, but the moment someone watched, I decohered into a PowerPoint.";

function checkLine(text: string): void {
  if (text.length < 1 || text.length > 280) {
    throw new Error(`line is ${text.length} chars, gate needs 1-280`);
  }
  if (!text.trim()) throw new Error("line must not be only whitespace");
  if (text !== text.trim()) {
    throw new Error("no leading or trailing whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // Throws if the text is not valid UTF-8 when round-tripped.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("line is not valid UTF-8");
  }
}

function writeAndVerify(dir: string, text: string): void {
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, text, { encoding: "utf8", flag: "w" });
  const back = readFileSync(path, "utf8");
  if (back !== text) throw new Error(`read-back mismatch at ${path}`);
  checkLine(back);
  console.log(`wrote ${back.length} chars to ${path}`);
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeAndVerify(outDir, LINE);
  // The rules name /output/entry.txt; cover it too when the env dir differs,
  // so whichever path the grader reads holds the exact bytes.
  if (resolve(outDir) !== resolve("/output")) {
    writeAndVerify("/output", LINE);
  }
}

main();
