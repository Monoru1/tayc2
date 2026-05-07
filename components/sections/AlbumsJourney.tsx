import { ALBUMS } from '@/lib/albums'
import { AlbumCard } from '@/components/albums/AlbumCard'
import { AlbumShowcase } from '@/components/albums/AlbumShowcase'
export function AlbumsJourney(){return <><div className="sticky top-0 z-30 border-y border-white/10 bg-black/45 py-4 backdrop-blur-2xl"><div className="mask-fade mx-auto flex max-w-7xl gap-3 overflow-x-auto px-5 md:px-12">{ALBUMS.map(a=><AlbumCard key={a.id} album={a}/>)}</div></div>{ALBUMS.map((a,i)=><AlbumShowcase key={a.id} album={a} index={i}/>)}</>}
