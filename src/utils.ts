/** HTML comment marker used to delimit the AI-generated section in PR bodies. */
export const AI_MARKER = '<!-- ai-pr-summary -->';

/**
 * Merge an AI-generated summary into an existing PR body.
 *
 * - If the body already contains a marked AI section, it is replaced in-place.
 * - If the body has other content, the AI section is appended after a separator.
 * - If the body is empty, the AI section becomes the entire body.
 */
export function mergeBody(existingBody: string, summary: string): string {
  const aiSection = `${AI_MARKER}\n\n${summary}\n\n${AI_MARKER}`;

  if (existingBody.includes(AI_MARKER)) {
    const regex = new RegExp(`${AI_MARKER}[\\s\\S]*${AI_MARKER}`);
    return existingBody.replace(regex, aiSection);
  }

  return existingBody
    ? `${existingBody}\n\n---\n\n${aiSection}`
    : aiSection;
}

/**
 * Build the final prompt by substituting `{diff}` and `{title}` placeholders.
 */
export function buildPrompt(
  template: string,
  diff: string,
  title: string
): string {
  return template.replace('{diff}', diff).replace('{title}', title);
}

/**
 * Validate that a provider name is one we support.
 */
export function validateProvider(provider: string): 'anthropic' | 'openai' {
  const normalized = provider.trim().toLowerCase();
  if (normalized !== 'anthropic' && normalized !== 'openai') {
    throw new Error(
      `Unsupported provider "${provider}". Must be "anthropic" or "openai".`
    );
  }
  return normalized;
}
