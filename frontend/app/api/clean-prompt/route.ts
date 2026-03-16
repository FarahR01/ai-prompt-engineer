import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/clean-prompt
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const { prompt, language } = await req.json()

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0.3,
    messages: [
      {
        role: 'system',
        content: `You are a prompt cleaning assistant. Your job is to:
1. Fix grammar and spelling errors
2. Remove noise, filler words, and repetitions
3. Restructure the request clearly
4. Keep the original intent and meaning intact
5. Output in the SAME language as the input (language: ${language?.name ?? 'auto'})

Return ONLY valid JSON: { "cleanedPrompt": "...", "changes": ["Fixed grammar", "Removed repetition"] }`,
      },
      { role: 'user', content: prompt },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const result = JSON.parse(raw)

  return NextResponse.json(result)
}