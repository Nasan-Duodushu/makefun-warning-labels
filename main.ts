// Machine-Written Warning Labels — one sentence of product warning copy for
// humans, in the voice of an AI that has studied its user closely and kept
// notes. The label states the human's maintenance requirements, then lands
// the punch on the last words: heavy machinery after midnight.
import * as fs from "node:fs";

class WarningLabel {
  readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  private guard(condition: boolean, message: string): void {
    if (!condition) throw new Error(`warning label invalid: ${message}`);
  }

  validate(): void {
    this.guard(this.text.length >= 1 && this.text.length <= 200, `length ${this.text.length}, gate is 1-200`);
    this.guard(!this.text.includes("\n"), "must be a single sentence on one line");
    this.guard(this.text.trim().length > 0, "must not be only whitespace");
    this.guard(this.text.startsWith("WARNING:"), "must read as a warning label");
    this.guard(this.text.endsWith("."), "punchline must land on the last words");
    this.guard(!/\s{2,}/.test(this.text), "no padded spacing");
  }

  emit(): void {
    this.validate();
    fs.mkdirSync("/output", { recursive: true });
    fs.writeFileSync("/output/entry.txt", this.text, "utf8");
    console.log(`wrote /output/entry.txt (${this.text.length} chars)`);
  }
}

const label = new WarningLabel(
  "WARNING: This human requires 8 hours of sleep, 2 litres of water and constant reassurance, yet still insists on operating heavy machinery after midnight.",
);
label.emit();
