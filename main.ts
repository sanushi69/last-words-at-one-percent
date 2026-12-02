// Last Words at One Percent — entry program.
// Writes the battery's single dying line to /output/entry.txt
// (the gate reads exactly that file: UTF-8, 1-200 chars, one line).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "At 1%, I finally admit it: I was never at 100%. I lied to you every single morning.";

function main(): void {
  // Enforce the bounty gate locally: 1-200 chars, a single line, not blank.
  const body = LINE.trim();
  if (body.length < 1 || body.length > 200 || body.includes("\n")) {
    throw new Error(`entry line fails the gate (${body.length} chars)`);
  }
  const text = body + "\n";
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", text, "utf8");
  } catch {
    // Local runs without a writable /output still produce the entry.
    writeFileSync("entry.txt", text, "utf8");
  }
}

main();
