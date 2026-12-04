// Planet Earth v2.0 Patch Notes — entry program.
// Writes a single patch-note line to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, a single line, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed: the snooze button now grants nine extra minutes of sleep, none of which count as rest.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
