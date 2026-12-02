import { mkdirSync, openSync, writeSync, closeSync, chmodSync } from "node:fs";

// Miso-butter shrimp fried rice recipe (9 lines, 967 characters, LF, no trailing newline).
const LINES: string[] = [
  "Miso-butter shrimp fried rice, serves 2",
  "Use 350g cooked, chilled rice; 180g peeled shrimp, patted dry; 80g diced carrot; 60g thawed, dried peas; 100g beaten egg; 8g minced garlic; 6g grated ginger; 20g sliced spring onion; 15ml neutral oil; 15g butter.",
  "Sauce: mix 15ml soy sauce, 10g white miso and 5ml lime juice.",
  "1. Heat a large frying pan on medium-high for 1 minute. Add 5ml oil and egg; scramble 1 minute, then remove.",
  "2. On high, add 5ml oil and shrimp; fry 2 minutes, turning halfway. Remove.",
  "3. Add remaining oil and carrot; fry on medium-high 2 minutes. Add garlic, ginger and butter; stir 0.5 minute.",
  "4. Add rice; press flat on high for 2 minutes. Toss, add peas and sauce around the hot edge; fry 1 minute. Return shrimp and egg; toss 1 minute, until shrimp are opaque. Add spring onion.",
  "Variations: swap shrimp for 180g firm tofu; swap peas for 60g sweetcorn.",
  "Tips: chill rice spread thin; dry all additions; fry in two batches for smoky, separate grains.",
];

const TEXT: string = LINES.join("\n");

// Guard: never write an empty entry (the gate rejects whitespace-only text).
if (TEXT.length === 0) {
  throw new Error("refusing to write an empty recipe");
}

// Encode explicitly as UTF-8 so the bytes on disk are exactly the text above.
const BYTES: Buffer = Buffer.from(TEXT, "utf8");

mkdirSync("/output", { recursive: true });

// Direct write in place: open + write + close, then chmod 0644. No temp file, no rename.
const fd: number = openSync("/output/entry.txt", "w");
try {
  const written: number = writeSync(fd, BYTES);
  if (written !== BYTES.length) {
    throw new Error(`short write: wrote ${written} of ${BYTES.length} bytes`);
  }
} finally {
  closeSync(fd);
}
chmodSync("/output/entry.txt", 0o644);
