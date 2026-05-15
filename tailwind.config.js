/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#05070a',
          panel: '#0b1018',
          line: '#1a2230',
          neon: '#39ff14',
          green: '#00ff88',
          blue: '#00d4ff',
          electric: '#1e90ff',
          danger: '#ff3860',
          warn: '#ffcc00',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        display: ['Orbitron', 'ui-sans-serif', 'system-ui'],
      },
      boxShadow: {
        'glow-green': '0 0 12px rgba(0,255,136,0.55), 0 0 28px rgba(0,255,136,0.25)',
        'glow-blue': '0 0 12px rgba(0,212,255,0.55), 0 0 28px rgba(0,212,255,0.25)',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0' } },
        scan: { '0%': { transform: 'translateY(-100%)' }, '100%': { transform: 'translateY(100%)' } },
      },
      animation: {
        blink: 'blink 1s steps(2) infinite',
        scan: 'scan 6s linear infinite',
      },
    },
  },
  plugins: [],
};
