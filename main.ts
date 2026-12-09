// A Dog's One-Line Yelp Review — the vacuum cleaner, reviewed by the dog who lives with it.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Vacuum Cleaner \u2605\u2606\u2606\u2606\u2606 \u2014 Loud, hungry, eats everything off the floor including the good snacks, and has never once offered me a treat. I gave it one star; it ate the other four.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} chars to /output/entry.txt`);
