import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/detect-language
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const { text } = await req.json()

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0,
    messages: [
      {
        role: 'system',
        content: `Detect the language of the input text. 
Return ONLY valid JSON: { "code": "en", "name": "English", "confidence": 0.98 }
Supported codes: en, fr, ar, es, de, it, pt, zh, ja, ko, ru, tr, nl, pl, sv`,
      },
      { role: 'user', content: text },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const language = JSON.parse(raw)

  return NextResponse.json({ language })
}