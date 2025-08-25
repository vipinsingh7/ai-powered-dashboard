import OpenAI from "openai";

const hasKey = !!process.env.OPENAI_API_KEY;

export async function chatCompletion(prompt: string): Promise<string> {
  if (!hasKey) {
    // mock response if no key
    return `AI (mock): I received: "${prompt}". Provide an OPENAI_API_KEY to enable real responses.`;
  }
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const resp = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a helpful AI embedded in a business dashboard. Be concise and actionable." },
      { role: "user", content: prompt }
    ],
    temperature: 0.2
  });
  return resp.choices[0]?.message?.content ?? "No response";
}
