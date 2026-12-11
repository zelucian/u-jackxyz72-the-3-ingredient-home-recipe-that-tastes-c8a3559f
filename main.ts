// Instant noodles bring the springy chew, but on their own they taste flat and hurried.
// Miso supplies the deep fermented savoriness that usually takes a broth hours to build.
// Browning the butter first turns a plain fat into something toasted, warm, and almost hazelnut-like.
// A splash of starchy noodle water does the emulsifying: it melts the miso into the butter so the sauce clings instead of pooling.
// That glossy coating is what fools the tongue — every strand arrives seasoned instead of sitting in sauce.
// Cheap pantry parts, one patient pan, and the bowl eats like somebody charged you for the ambience.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "One pack instant noodles, 1 tbsp miso, 2 tbsp butter browned till nutty; toss with a splash of noodle water till glossy like ramen-bar silk.";

if (typeof LINE !== "string") {
  throw new Error("LINE must be a string");
}
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`LINE must be 1-160 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line without newline characters");
}
if (LINE.trim().length === 0) {
  throw new Error("LINE must not be whitespace only");
}
if (LINE.startsWith(" ") || LINE.endsWith(" ")) {
  throw new Error("LINE must not have leading or trailing spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
