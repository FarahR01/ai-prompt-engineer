import { ChatRequestBody } from '@/types'
import { NextRequest, NextResponse } from 'next/server'

// ─────────────────────────────────────────────────────────────────────────────
// POST /api/chat
// Main pipeline entry point
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body: ChatRequestBody = await req.json()
    const { message, history = [] } = body

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Step 1: Detect language
    const langRes = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/detect-language`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: message }),
    })
    const { language } = await langRes.json()

    // Step 2: Clean prompt
    const cleanRes = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/clean-prompt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: message, language }),
    })
    const { cleanedPrompt } = await cleanRes.json()

    // Step 3: Detect intent
    const intentRes = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/detect-intent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: cleanedPrompt }),
    })
    const { intent } = await intentRes.json()

    // Step 4: Optimize & generate frameworks
    const optimizeRes = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/optimize-prompt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawPrompt: message,
        cleanedPrompt,
        detectedLanguage: language.code,
        detectedIntent: intent.category,
        frameworks: ['crispy', 'clear', 'care'],
      }),
    })
    const { generatedPrompts, bestFramework } = await optimizeRes.json()

    return NextResponse.json({
      language,
      intent,
      cleanedPrompt,
      generatedPrompts,
      bestFramework,
    })
  } catch (err) {
    console.error('[/api/chat]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}