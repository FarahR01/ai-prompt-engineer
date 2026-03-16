import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { FRAMEWORKS } from '@/lib/frameworks/definitions'
import { FrameworkId, GeneratedPrompt, PromptScore } from '@/types'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/optimize-prompt
// Generates structured prompts for each requested framework in parallel
// ─────────────────────────────────────────────────────────────────────────────

async function generateForFramework(
  rawPrompt: string,
  cleanedPrompt: string,
  frameworkId: FrameworkId,
  language: string,
  intent: string,
): Promise<GeneratedPrompt> {
  const fw = FRAMEWORKS[frameworkId]

  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0.5,
    messages: [
      {
        role: 'system',
        content: `${fw.systemPrompt}

The user's original language is: ${language}
The detected intent is: ${intent}
Output in the SAME language as the original prompt.

Return ONLY valid JSON with the section keys: ${fw.sections.map((s) => s.key).join(', ')}
Example: { ${fw.sections.map((s) => `"${s.key}": "..."`).join(', ')} }`,
      },
      {
        role: 'user',
        content: `Original prompt: "${rawPrompt}"\nCleaned prompt: "${cleanedPrompt}"`,
      },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const sections = JSON.parse(raw)

  // Assemble full prompt string
  const fullPrompt = fw.sections
    .map((s) => `**${s.label}:** ${sections[s.key] ?? ''}`)
    .join('\n\n')

  // Score it
  const score = await scorePrompt(fullPrompt)

  return {
    frameworkId,
    frameworkName: fw.name,
    sections: fw.sections.map((s) => ({
      key: s.key,
      label: s.label,
      content: sections[s.key] ?? '',
    })),
    fullPrompt,
    score,
  }
}

async function scorePrompt(prompt: string): Promise<PromptScore> {
  const completion = await openai.chat.completions.create({
    model: process.env.LLM_MODEL ?? 'gpt-4o-mini',
    temperature: 0,
    messages: [
      {
        role: 'system',
        content: `Score this prompt on 4 criteria, each from 0 to 10.
Return ONLY valid JSON:
{ "clarity": 8.5, "completeness": 9.0, "constraints": 7.5, "structure": 9.2 }`,
      },
      { role: 'user', content: prompt },
    ],
  })

  const raw = completion.choices[0].message.content ?? '{}'
  const scores = JSON.parse(raw)

  const overall =
    (scores.clarity + scores.completeness + scores.constraints + scores.structure) / 4

  return { overall: Math.round(overall * 10) / 10, ...scores }
}

export async function POST(req: NextRequest) {
  const { rawPrompt, cleanedPrompt, detectedLanguage, detectedIntent, frameworks } =
    await req.json()

  const frameworkIds: FrameworkId[] = frameworks ?? ['crispy', 'clear', 'care']

  // Run all frameworks in parallel
  const generatedPrompts = await Promise.all(
    frameworkIds.map((id) =>
      generateForFramework(rawPrompt, cleanedPrompt, id, detectedLanguage, detectedIntent),
    ),
  )

  // Pick best framework by overall score
  const bestFramework = generatedPrompts.reduce((best, current) =>
    current.score.overall > best.score.overall ? current : best,
  ).frameworkId

  return NextResponse.json({ generatedPrompts, bestFramework })
}