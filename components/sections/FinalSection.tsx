'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { fadeFinal } from '@/lib/audio'
export function FinalSection(){const ref=useRef<HTMLElement>(null);useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const ctx=gsap.context(()=>{gsap.from('.final',{opacity:0,y:30,duration:1.5,stagger:.25,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 65%',onEnter:()=>fadeFinal()}})},ref);return()=>ctx.revert()},[]);return <section ref={ref} className="relative flex min-h-screen items-center justify-center px-6 text-center"><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(106,0,255,.12),transparent_35%)]"/><div className="relative z-10"><p className="final serif text-5xl font-light md:text-8xl">Joyeux anniversaire.</p><p className="final serif mt-6 text-3xl italic text-stroke md:text-6xl">Merci pour tout.</p><p className="final mono mt-14 text-[10px] uppercase tracking-[.55em] text-white/25">— avec amour, un fan</p></div></section>}
