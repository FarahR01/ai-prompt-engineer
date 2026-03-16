// ─────────────────────────────────────────────────────────────────────────────
// AugePrompt — Global Types
// ─────────────────────────────────────────────────────────────────────────────

// ── Pipeline ─────────────────────────────────────────────────────────────────

export type PipelineStep =
  | 'language_detection'
  | 'prompt_cleaning'
  | 'intent_detection'
  | 'role_generation'
  | 'context_expansion'
  | 'framework_generation'
  | 'prompt_comparison'
  | 'prompt_optimization'
  | 'scoring'

export type PipelineStatus = 'pending' | 'running' | 'done' | 'error'

export interface PipelineState {
  step: PipelineStep
  status: PipelineStatus
  label: string
}

// ── Language ──────────────────────────────────────────────────────────────────

export interface DetectedLanguage {
  code: string        // 'en', 'fr', 'ar', ...
  name: string        // 'English', 'French', ...
  confidence: number  // 0-1
}

// ── Intent ───────────────────────────────────────────────────────────────────

export type IntentCategory =
  | 'technical'
  | 'writing'
  | 'coding'
  | 'research'
  | 'marketing'
  | 'email'
  | 'data_analysis'
  | 'creative'
  | 'other'

export interface DetectedIntent {
  category: IntentCategory
  label: string
  confidence: number
  subtask?: string
}

// ── Frameworks ────────────────────────────────────────────────────────────────

export type FrameworkId = 'crispy' | 'clear' | 'care' | 'coast' | 'cot'

export interface FrameworkSection {
  key: string
  label: string
  content: string
}

export interface GeneratedPrompt {
  frameworkId: FrameworkId
  frameworkName: string
  sections: FrameworkSection[]
  fullPrompt: string   // assembled, ready-to-use
  score: PromptScore
}

// ── Scoring ───────────────────────────────────────────────────────────────────

export interface PromptScore {
  overall: number        // 0-10
  clarity: number
  completeness: number
  constraints: number
  structure: number
}

// ── Chat / Messages ───────────────────────────────────────────────────────────

export type MessageRole = 'user' | 'assistant'

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string             // raw user input or assistant narrative
  timestamp: Date

  // Only on assistant messages
  pipeline?: PipelineState[]
  language?: DetectedLanguage
  intent?: DetectedIntent
  generatedPrompts?: GeneratedPrompt[]
  bestFramework?: FrameworkId
  isStreaming?: boolean
}

// ── Session / History ─────────────────────────────────────────────────────────

export interface ChatSession {
  id: string
  title: string
  createdAt: Date
  updatedAt: Date
  messages: ChatMessage[]
  messageCount: number
}

// ── Template ──────────────────────────────────────────────────────────────────

export type TemplateCategory = 'coding' | 'email' | 'research' | 'marketing' | 'data_analysis' | 'writing'

export interface PromptTemplate {
  id: string
  title: string
  category: TemplateCategory
  description: string
  exampleInput: string
}

// ── API Payloads ──────────────────────────────────────────────────────────────

export interface ChatRequestBody {
  message: string
  sessionId?: string
  history?: Array<{ role: MessageRole; content: string }>
}

export interface OptimizeRequestBody {
  rawPrompt: string
  detectedLanguage: string
  detectedIntent: IntentCategory
  frameworks: FrameworkId[]
}

export interface ScoreRequestBody {
  prompt: string
  frameworkId: FrameworkId
}