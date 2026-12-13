import OpenAI from 'openai';

export async function generateWithOpenAI(
  apiKey: string,
  model: string,
  prompt: string
): Promise<string> {
  const client = new OpenAI({ apiKey });

  try {
    const response = await client.chat.completions.create({
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 1024,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error(
        'Empty response from OpenAI — the model returned no content'
      );
    }

    return content;
  } catch (error: unknown) {
    if (error instanceof OpenAI.APIError) {
      throw new Error(
        `OpenAI API error (${error.status}): ${error.message}`
      );
    }
    throw error;
  }
}
