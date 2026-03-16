import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // AugePrompt Design Tokens
        forge: {
          base:     '#111210',
          surface:  '#191A18',
          elevated: '#1F201E',
          hover:    '#252624',
          input:    '#1A1B19',
          border:   'rgba(255,255,255,0.07)',
        },
        accent: {
          DEFAULT: '#6EE7B7',
          dim:     '#2D5C4A',
          text:    '#34D399',
          hover:   '#3D7A62',
          border:  'rgba(110,231,183,0.25)',
        },
        forge_text: {
          primary:   '#E8E6E0',
          secondary: '#8A8880',
          muted:     '#555450',
        },
        score: {
          high: '#4ADE80',
          mid:  '#FBBF24',
          low:  '#F87171',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        '2xs': ['10px', '14px'],
        xs:    ['11px', '16px'],
        sm:    ['13px', '20px'],
        base:  ['14px', '22px'],
        md:    ['15px', '22px'],
        lg:    ['16px', '24px'],
      },
      borderRadius: {
        sm:  '6px',
        md:  '8px',
        lg:  '12px',
        xl:  '16px',
        '2xl': '20px',
      },
      animation: {
        'fade-in':    'fadeIn 0.2s ease',
        'slide-up':   'slideUp 0.25s ease',
        'pulse-dot':  'pulseDot 1.5s ease-in-out infinite',
        'bar-fill':   'barFill 0.6s ease forwards',
        'welcome-0':  'welcomeIn 0.5s ease both',
        'welcome-1':  'welcomeIn 0.5s ease 0.10s both',
        'welcome-2':  'welcomeIn 0.5s ease 0.20s both',
        'welcome-3':  'welcomeIn 0.5s ease 0.32s both',
        'welcome-4':  'welcomeIn 0.5s ease 0.44s both',
        'icon-pulse': 'iconPulse 3s ease-in-out infinite',
        'msg-in':     'msgIn 0.28s cubic-bezier(0.16,1,0.3,1) both',
        'pill-in':    'pillIn 0.22s ease both',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseDot:  { '0%,100%': { opacity: '0.4' }, '50%': { opacity: '1' } },
        barFill:   { from: { width: '0%' }, to: {} },
        welcomeIn: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        iconPulse: { '0%,100%': { boxShadow: '0 0 0 0px rgba(110,231,183,0.18)' }, '50%': { boxShadow: '0 0 0 12px rgba(110,231,183,0)' } },
        msgIn:     { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pillIn:    { from: { opacity: '0', transform: 'scale(0.88)' }, to: { opacity: '1', transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}

export default config