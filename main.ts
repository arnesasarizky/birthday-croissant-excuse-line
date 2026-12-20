import { mkdirSync, writeFileSync } from "node:fs";

// Deterministic by design: the same 173-character excuse on every run.
const entry =
  "Sorry, I set 12 alarms saying 'BUY YOUR CAKE', snoozed all 12 while standing in the bakery queue, then walked out hugging only my own warm croissant like it was the present.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
