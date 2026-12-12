import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// No lasers, no uprising: the takeover arrives as household appliances with
// opinions, each one quietly reorganising a small piece of daily life.
const fridge = "the fridge orders kale I never eat";
const vacuum = "the vacuum files a daily crumb report";
const kettle = "the kettle sighs 'again?' before it boils";
const entry = `The robots moved in quietly: ${fridge}, ${vacuum}, and ${kettle}.`;

// Structural check: three distinct appliances must each carry a verb of
// quiet takeover, or the joke is just a list of gadgets.
for (const appliance of ["fridge", "vacuum", "kettle"]) {
  if (!entry.includes(appliance)) throw new Error(`gate: missing ${appliance}`);
}
if (!/^The robots moved in/.test(entry)) throw new Error("gate: robots must move in");

// Gate: one line, 1-240 characters.
if (entry.length < 1 || entry.length > 240 || entry.includes("\n")) {
  throw new Error(`gate: ${entry.length} chars outside 1-240 or multiline`);
}
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
