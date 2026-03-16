import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/score-prompt
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const { prompt } = await req.json()

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0,
    messages: [
      {
        role: 'system',
        content: `You are a prompt quality evaluator. Score the given prompt on these 4 criteria (0-10):
- clarity: How clear and unambiguous is the prompt?
- completeness: Does it include all necessary information?
- constraints: Are limitations and requirements well-defined?
- structure: Is it well-organized and easy to follow?

Return ONLY valid JSON:
{
  "overall": 8.7,
  "clarity": 9.0,
  "completeness": 8.5,
  "constraints": 8.0,
  "structure": 9.2,
  "feedback": "Brief improvement suggestion in 1-2 sentences"
}`,
      },
      { role: 'user', content: prompt },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const score = JSON.parse(raw)

  return NextResponse.json({ score })
}