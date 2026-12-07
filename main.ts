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

function assertVoiceLocks(text: string): void {
  // The joke only lands if both anchors survive: the setup word
  // ("superposition") and the punchline object ("PowerPoint"). If either
  // is edited away, the line is a different joke, not a revision of this one.
  if (!text.includes("superposition")) {
    throw new Error('line must contain "superposition"');
  }
  if (!text.includes("PowerPoint")) {
    throw new Error('line must contain "PowerPoint"');
  }
  // The line must end in exactly one full stop: a trailing ellipsis or a
  // second period would change the punchline's rhythm.
  if (!text.endsWith(".") || text.endsWith("..")) {
    throw new Error("line must end in exactly one period");
  }
  // The word "quantum" must never appear: the line is spoken BY a quantum
  // computer, and naming the premise out loud would explain the joke.
  if (/\bquantum\b/i.test(text)) {
    throw new Error('line must not explain itself with the word "quantum"');
  }
}

function checkLine(text: string): void {
  assertVoiceLocks(text);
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
