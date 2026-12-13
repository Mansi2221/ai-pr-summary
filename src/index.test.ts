import { describe, it, expect } from "vitest";

const marker = "<!-- ai-pr-summary -->";

function mergeBody(existingBody: string, summary: string): string {
  const aiSection = `${marker}\n\n${summary}\n\n${marker}`;
  if (existingBody.includes(marker)) {
    const regex = new RegExp(`${marker}[\\s\\S]*${marker}`);
    return existingBody.replace(regex, aiSection);
  }
  return existingBody ? `${existingBody}\n\n---\n\n${aiSection}` : aiSection;
}

function buildPrompt(template: string, diff: string, title: string): string {
  return template.replace("{diff}", diff).replace("{title}", title);
}

describe("mergeBody", () => {
  it("inserts AI section into empty body", () => {
    const result = mergeBody("", "Generated summary");
    expect(result).toContain(marker);
    expect(result).toContain("Generated summary");
  });

  it("appends to existing body with separator", () => {
    const result = mergeBody("Existing description", "New summary");
    expect(result).toContain("Existing description");
    expect(result).toContain("---");
    expect(result).toContain("New summary");
  });

  it("replaces existing AI section", () => {
    const existing = `Some text\n\n${marker}\n\nOld summary\n\n${marker}\n\nMore text`;
    const result = mergeBody(existing, "Updated summary");
    expect(result).toContain("Updated summary");
    expect(result).not.toContain("Old summary");
    expect(result).toContain("Some text");
    expect(result).toContain("More text");
  });

  it("preserves surrounding content on replacement", () => {
    const existing = `Before\n\n${marker}\n\nOld\n\n${marker}\n\nAfter`;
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
