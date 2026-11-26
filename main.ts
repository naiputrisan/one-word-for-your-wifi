import { mkdirSync, writeFileSync } from "node:fs";

// One Word for Your Wi-Fi — make.fun entry.
// The word: Gaslighting. My Wi-Fi insists it is connected while nothing
// loads, then blames my device, my spot on the couch, me. The network
// that says the problem is you.
const WORD = "Gaslighting";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD);
