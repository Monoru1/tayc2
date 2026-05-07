import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink:'#050208', violet:'#6A00FF', lilac:'#B26BFF', gold:'#FFD166', rose:'#FF2E63', milk:'#F8F4FF' },
      fontFamily: { serif:['Cormorant Garamond','Georgia','serif'], mono:['JetBrains Mono','monospace'], sans:['Inter','system-ui','sans-serif'] },
      keyframes: {
        glow:{'0%,100%':{opacity:.55,transform:'scale(1)'},'50%':{opacity:1,transform:'scale(1.08)'}},
        float:{'0%,100%':{transform:'translateY(0)'},'50%':{transform:'translateY(-22px)'}},
        scan:{'0%':{transform:'translateY(-120%)'},'100%':{transform:'translateY(120%)'}}
      },
      animation:{ glow:'glow 4s ease-in-out infinite', float:'float 7s ease-in-out infinite', scan:'scan 5s linear infinite' }
    }
  },
  plugins: []
}
export default config
