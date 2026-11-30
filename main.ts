import { writeFileSync, mkdirSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line
// One line, 162 characters: peanut butter on cheddar, defended on
// flavour logic — protein meets salt, cream softens sharpness, and it
// delivers the richness of nachos without the crunch going soggy.
// The em-dash after "chaos" is U+2014, written as UTF-8 (e2 80 94);
// the guard below counts characters, not bytes, so it stays in range.
const LINE =
  "Peanut butter on cheddar isn't chaos—it's protein meeting salt, cream softening sharpness, the richness you wanted from nachos without the crunch turning to mush.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
