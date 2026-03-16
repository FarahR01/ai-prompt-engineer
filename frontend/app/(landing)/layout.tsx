// import type { Metadata } from 'next'
// import { Syne, DM_Sans, JetBrains_Mono } from 'next/font/google'
// import '@/styles/landing.css'

// const syne = Syne({
//   subsets: ['latin'],
//   weight: ['400', '500', '600', '700', '800'],
//   variable: '--font-syne',
//   display: 'swap',
// })

// const dmSans = DM_Sans({
//   subsets: ['latin'],
//   weight: ['300', '400', '500'],
//   variable: '--font-dm',
//   display: 'swap',
// })

// const jetbrains = JetBrains_Mono({
//   subsets: ['latin'],
//   weight: ['400', '500'],
//   variable: '--font-mono',
//   display: 'swap',
// })

// export const metadata: Metadata = {
//   title: 'PromptForge AI — Turn any idea into a perfect prompt',
//   description:
//     'Transform rough ideas into structured, professional AI prompts using proven frameworks — CRISPY, CLEAR, CARE and more. Built by Farah Rihane.',
//   openGraph: {
//     title: 'PromptForge AI',
//     description: 'Turn any rough idea into a perfect AI prompt.',
//     type: 'website',
//   },
// }

// export default function LandingLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html
//       lang="en"
//       className={`${syne.variable} ${dmSans.variable} ${jetbrains.variable}`}
//     >
//       <body className="landing-body">{children}</body>
//     </html>
//   )
// }