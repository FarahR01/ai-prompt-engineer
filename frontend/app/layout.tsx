import type { Metadata } from 'next'
import { DM_Sans, Syne, JetBrains_Mono } from 'next/font/google'
import '@/app/globals.css'

// ── Fonts ──────────────────────────────────────────────────────────
// DM Sans — app chat UI
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

// Syne — landing page headings (serif-style display)
const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

// JetBrains Mono — code / mono elements
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

// ── Metadata ───────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: 'AugePrompt — Professional Prompt Optimizer',
  description:
    'Transform any rough prompt into a structured, professional AI prompt using advanced prompt engineering frameworks.',
  keywords: ['prompt engineering', 'AI', 'chatbot', 'CRISPY', 'prompt optimizer'],
}

// ── Root layout ────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${syne.variable} ${jetbrainsMono.variable}`}
    >
      <body
        style={{
          /*
           * NO overflow: hidden here.
           * The chat app adds its own overflow via the (chat) layout.
           * The landing page needs the body to scroll freely.
           * Each route controls its own scroll behaviour.
           */
          margin: 0,
          background: '#111210',
          color: '#E8E6E0',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
          fontFamily: "var(--font-dm-sans, 'DM Sans', system-ui, sans-serif)",
        }}
      >
        {children}
      </body>
    </html>
  )
}