'use client'
import { useState } from 'react'
import { startAudio, stopAudio } from '@/lib/audio'
export function SoundControl(){const [on,setOn]=useState(false);return <button data-hover onClick={()=>{on?stopAudio():startAudio();setOn(!on)}} className="fixed right-5 top-5 z-[100] rounded-full border border-white/10 bg-black/35 px-4 py-2 mono text-[10px] uppercase tracking-[.28em] text-white/60 backdrop-blur-xl hover:text-gold hover:border-gold/40"><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full" style={{background:on?'#FFD166':'rgba(255,255,255,.35)',boxShadow:on?'0 0 10px #FFD166':'none'}}/> {on?'Son actif':'Activer son'}</button>}
