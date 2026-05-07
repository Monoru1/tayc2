export const SOURCES = {
  appleArtist: 'https://music.apple.com/fr/artist/tayc/1240753121',
  youtube: 'https://www.youtube.com/@Tayc',
  spotify: 'https://open.spotify.com/artist/6WpCQBMBV1IEcDRIo2SFbC',
}

export const artistImages = {
  hero: 'https://www.rtl.fr/assets/img/2026/01/15/660x660/tayc-coach-surprise-de-la-15e-saison-de-the-voice-7900562177.jpg',
  stage: 'https://www.francetvpro.fr/sites/default/files/styles/teaser/public/2022-09/tayc.jpg',
  theatre: 'https://www.pathe.fr/media/films/tayc-x-red-bull-symphonic-dernier-accord-50439/lg/tayc-x-red-bull-symphonic-dernier-accord-50439-0.jpg',
  fallback: '/images/tayc/generated-tayc-aura.svg',
}

export function ytThumb(id?: string) {
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : ''
}

export function youtubeEmbed(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&color=white`
}

export function appleEmbed(albumId: string) {
  return `https://embed.music.apple.com/fr/album/${albumId}`
}
