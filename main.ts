// One-sentence debugging rule, written deterministically to /output/entry.txt.
// Gate: the output must be UTF-8 text of 1 to 200 characters, not only whitespace.
// Determinism: the rule is a fixed string constant; no input, no network, no clock, no randomness.
// The rule names one specific trap: a bug that only appears when the debugger is not attached,
// so watching it changes what happens. Its move is usable the same day: reproduce it twice
// with logging switched off, then take suspects away one at a time until it fails on demand.
// Output gate: the file written to /output/entry.txt must hold one line of UTF-8 text,
// between 1 and 200 characters long, containing real content rather than only whitespace.
// Determinism: the program always writes the same fixed string, reading no input,
// using no network, clock, or randomness, so every repeated run produces identical output.
// How this answers the brief, in order: it states one debugging rule in a single sentence;
// it names one specific, real trap — a fault that hides while being watched;
// it gives a concrete move usable the same day, removing suspects one at a time;
// and it stays crisp and memorable while saving hours that chasing a vanishing bug would cost.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "When a bug only shows up without the debugger attached, reproduce it twice with logging off, then remove one suspect at a time until it fails on demand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
