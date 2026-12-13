import { describe, it, expect } from "vitest";
import { mergeBody, buildPrompt, validateProvider, AI_MARKER } from "./utils";

describe("mergeBody", () => {
  it("inserts AI section into empty body", () => {
    const result = mergeBody("", "Generated summary");
    expect(result).toContain(AI_MARKER);
    expect(result).toContain("Generated summary");
  });

  it("appends to existing body with separator", () => {
    const result = mergeBody("Existing description", "New summary");
    expect(result).toContain("Existing description");
    expect(result).toContain("---");
    expect(result).toContain("New summary");
  });

  it("replaces existing AI section", () => {
    const existing = `Some text\n\n${AI_MARKER}\n\nOld summary\n\n${AI_MARKER}\n\nMore text`;
    const result = mergeBody(existing, "Updated summary");
    expect(result).toContain("Updated summary");
    expect(result).not.toContain("Old summary");
    expect(result).toContain("Some text");
    expect(result).toContain("More text");
  });

  it("preserves surrounding content on replacement", () => {
    const existing = `Before\n\n${AI_MARKER}\n\nOld\n\n${AI_MARKER}\n\nAfter`;
    const result = mergeBody(existing, "New");
    expect(result.startsWith("Before")).toBe(true);
    expect(result.endsWith("After")).toBe(true);
  });
});

describe("buildPrompt", () => {
  it("replaces title and diff placeholders", () => {
    const template = "Review {title}\n\nDiff:\n{diff}";
    const result = buildPrompt(template, "file changes here", "Fix auth bug");
    expect(result).toContain("Fix auth bug");
    expect(result).toContain("file changes here");
    expect(result).not.toContain("{title}");
    expect(result).not.toContain("{diff}");
  });
});

describe("validateProvider", () => {
  it("accepts 'anthropic'", () => {
    expect(validateProvider("anthropic")).toBe("anthropic");
  });

  it("accepts 'openai'", () => {
    expect(validateProvider("openai")).toBe("openai");
  });

  it("normalizes whitespace and case", () => {
    expect(validateProvider("  Anthropic  ")).toBe("anthropic");
    expect(validateProvider("OpenAI")).toBe("openai");
  });

  it("rejects unsupported providers", () => {
    expect(() => validateProvider("gemini")).toThrow("Unsupported provider");
  });
});
