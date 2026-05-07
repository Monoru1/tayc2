import type { Metadata, Viewport } from 'next'
import './globals.css'
export const metadata: Metadata = { title:'JÖYA.EXE V4 — Tayc Universe', description:'Expérience fan immersive pour Tayc', robots:'noindex,nofollow' }
export const viewport: Viewport = { width:'device-width', initialScale:1, themeColor:'#050208' }
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fr"><body>{children}</body></html>}
