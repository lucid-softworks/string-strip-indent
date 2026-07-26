import { describe, expect, it } from "vitest";

import { stripIndent } from "../src/index.js";

describe("stripIndent", () => {
  it("removes common indentation and preserves relative indentation", () => {
    expect(stripIndent("  a\n    b\n  c")).toBe("a\n  b\nc");
  });
  it("ignores blank lines when measuring", () => {
    expect(stripIndent("  a\n\n  b")).toBe("a\n\nb");
  });
  it("returns all-blank and unindented input unchanged", () => {
    expect(stripIndent(" \n\t")).toBe(" \n\t");
    expect(stripIndent("a\n b")).toBe("a\n b");
  });
});
