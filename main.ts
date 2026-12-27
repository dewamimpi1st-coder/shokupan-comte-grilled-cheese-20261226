// One-line grilled cheese: shokupan, Comté and cheddar, upright rest.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const comteGrams = 60;
const cheddarGrams = 40;
const minutesPerSide = 3;

function recipe(): string {
  const bread = "Butter both outsides of thick shokupan";
  const filling = `fill with ${comteGrams}g grated Comté, ${cheddarGrams}g sharp cheddar and a whisper of Dijon`;
  const cooking = `cook low in cast iron ${minutesPerSide} min a side`;
  const trick = "then rest it upright on its crust so steam escapes";
  return `${bread}, ${filling}, ${cooking}, ${trick}.`;
}

const MAX_LINE_CHARS = 200;

function checkLine(value: string): void {
  if (value.trim().length === 0) throw new Error("the line must not be empty");
  if (value.includes("\n")) throw new Error("the line must stay on one line");
  if (value.length > MAX_LINE_CHARS) {
    throw new Error(`bad line: ${value.length} chars, over the ${MAX_LINE_CHARS} cap`);
  }
}

const line = recipe();
checkLine(line);
const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
console.log(line);
console.log(`(${line.length} characters, written to ${target})`);
