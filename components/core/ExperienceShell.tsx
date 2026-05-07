'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'
import { Cursor } from './Cursor'
import { VisualEffects } from './VisualEffects'
import { SoundControl } from './SoundControl'
export function ExperienceShell({children}:{children:React.ReactNode}){useEffect(()=>{const lenis=new Lenis({duration:1.35,smoothWheel:true,wheelMultiplier:.82});let raf=0;const loop=(t:number)=>{lenis.raf(t);raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return()=>{cancelAnimationFrame(raf);lenis.destroy()}},[]);return <><Cursor/><VisualEffects/><SoundControl/>{children}</>}
