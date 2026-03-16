import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/detect-intent
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const { prompt } = await req.json()

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0,
    messages: [
      {
        role: 'system',
        content: `Detect the intent and task type of the user's prompt.
Return ONLY valid JSON:
{
  "category": "technical | writing | coding | research | marketing | email | data_analysis | creative | other",
  "label": "Short human-readable label (e.g. 'Technical — Cloud Setup')",
  "confidence": 0.95,
  "subtask": "Optional specific subtask description"
}`,
      },
      { role: 'user', content: prompt },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const intent = JSON.parse(raw)

  return NextResponse.json({ intent })
}