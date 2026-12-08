import { readFileSync } from "node:fs";
import { pickQuote } from "../index.js";
import { quotes } from "../quotes.js";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

describe("Quote Picker", () => {
  it('package.json has "type": "module" and a "start" script', () => {
    expect(pkg.type).toBe("module");
    expect(pkg.scripts && typeof pkg.scripts.start).toBe("string");
    expect(pkg.scripts.start.length).toBeGreaterThan(0);
  });

  it('pickQuote() returns a string in the format "<text>" - <author>', () => {
    const result = pickQuote(quotes);
    expect(typeof result).toBe("string");
    expect(result).toMatch(/^".+" - .+$/);
  });

  it("returns a quote that comes from the array", () => {
    const allowed = quotes.map((q) => `"${q.text}" - ${q.author}`);
    for (let i = 0; i < 30; i++) {
      expect(allowed).toContain(pickQuote(quotes));
    }
  });

  it("returns an empty string for an empty array and does not throw", () => {
    expect(() => pickQuote([])).not.toThrow();
    expect(pickQuote([])).toBe("");
  });
});
