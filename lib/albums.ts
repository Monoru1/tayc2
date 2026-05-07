import { appleEmbed, ytThumb } from './media'

export type Track = { title: string; featuring?: string; youtubeId?: string; isLead?: boolean }
export type Album = {
  id:string; title:string; year:string; date:string; kind:string; mood:string; text:string;
  color:string; rgb:string; cover:string; appleId?:string; listenUrl?:string; tracks:Track[];
}

export const ALBUMS: Album[] = [
  {
    id:'alchemy', title:'Alchemy', year:'2017', date:'30 mai 2017', kind:'mixtape', color:'#8B5CF6', rgb:'139,92,246',
    mood:'Origines · Alchimie · première étincelle', cover:'/images/albums/alchemy.svg',
    text:"Le premier cercle. La matière brute. Une voix qui cherche encore son royaume, mais qui possède déjà la signature : douceur, tension, cœur.",
    listenUrl:'https://open.spotify.com/artist/6WpCQBMBV1IEcDRIo2SFbC',
    tracks:[{title:'Le verre de trop',isLead:true},{title:'Comme toi'},{title:'Que tu le veuilles ou pas'},{title:'Toxic boy'},{title:"C'est lui"},{title:'Huis Clos'}]
  },
  {
    id:'helios', title:'H E L I O S.', year:'2018', date:'27 juillet 2018', kind:'mixtape', color:'#F97316', rgb:'249,115,22',
    mood:'Solaire · ascension · chaleur', cover:'/images/albums/helios.svg',
    text:"La voix gagne en lumière. Hélios pose un soleil derrière la nuit : plus ample, plus direct, plus assumé.",
    listenUrl:'https://open.spotify.com/artist/6WpCQBMBV1IEcDRIo2SFbC',
    tracks:[{title:'Palavra',isLead:true},{title:'Pas prête'},{title:"C'est lui"},{title:'Moi je prouve',featuring:'Barack Adama'}]
  },
  {
    id:'nyxia', title:'NYXIA.', year:'2019', date:'2019 · trilogie', kind:'album', color:'#3B82F6', rgb:'59,130,246',
    mood:'Nocturne · spatial · magnétique', cover:'/images/albums/nyxia.svg',
    text:"NYXIA transforme l'afro-love en galaxie. Une nuit vaste, bleue, presque cosmique, où chaque refrain ressemble à une orbite.",
    listenUrl:'https://open.spotify.com/artist/6WpCQBMBV1IEcDRIo2SFbC',
    tracks:[{title:'Promis juré',isLead:true},{title:'Ewondo ou Bami',featuring:'Manu Dibango'},{title:'Moi je prouve',featuring:'Barack Adama'},{title:"C'est lui"},{title:'Pas prête'},{title:'Você'}]
  },
  {
    id:'fleur-froide', title:'Fleur froide', year:'2020', date:'4 décembre 2020', kind:'album', color:'#60A5FA', rgb:'96,165,250',
    mood:'Froid · sensualité · diamant', cover:'/images/albums/fleur-froide.svg', appleId:'fleur-froide/1542640882',
    text:"L'album qui cristallise tout : la fleur, le froid, l'amour blessé, la douceur dangereuse. Une pièce maîtresse de l'afro-love.",
    listenUrl:'https://music.apple.com/fr/album/fleur-froide/1542640882',
    tracks:[{title:'Cette vie'},{title:'Vrai OG'},{title:'Le miel'},{title:'Haine colorée',featuring:'Christine and the Queens'},{title:"N'y pense plus",isLead:true,youtubeId:'tBri_bBFuMs'},{title:'Comme toi'},{title:'Vous deux'},{title:'Baby papa'},{title:'African Sugar',featuring:'Tiwa Savage'},{title:'Qui'},{title:'Better'},{title:"J'ai mal"},{title:'Et si…',featuring:'Camille Lellouche'},{title:'Mieux'},{title:'5 ans'},{title:'Parle moi'},{title:'Toxic Boy'},{title:'Ride',featuring:'Leto'}]
  },
  {
    id:'fleur-froide-second-etat', title:'Fleur froide — Second état', year:'2021', date:'19 novembre 2021', kind:'réédition', color:'#93C5FD', rgb:'147,197,253',
    mood:'Cristallisation · profondeur · second souffle', cover:'/images/albums/fleur-froide-second-etat.svg', appleId:'fleur-froide-second-%C3%A9tat-la-cristallisation/1594863205',
    text:"La fleur se cristallise. Plus large, plus profonde, plus cinématographique. Ici, l'univers devient une matière complète.",
    listenUrl:'https://music.apple.com/fr/artist/tayc/1240753121',
    tracks:[{title:'Le Temps',isLead:true,youtubeId:'mUTsvbridvM'},{title:'Dis moi comment'},{title:'D O D O',isLead:true},{title:'Pas comme ça',featuring:'Tiakola'},{title:'Suis-moi',featuring:'Fally Ipupa'},{title:'Nue'},{title:'Sans effet'},{title:'Pour nous'}]
  },
  {
    id:'room-96', title:'ROOM 96', year:'2023', date:'14 février 2023', kind:'EP', color:'#EF4444', rgb:'239,68,68',
    mood:'Intime · rouge · minuit', cover:'/images/albums/room-96.svg', appleId:'room-96/1671826534',
    text:"Une chambre comme décor mental. ROOM 96 rapproche la caméra : moins de monde, plus de peau, plus de souvenir.",
    listenUrl:'https://music.apple.com/fr/album/room-96/1671826534',
    tracks:[{title:'96 Tears'},{title:'Room 69',isLead:true},{title:'Realize'},{title:'Encorps'},{title:'Carry Me',isLead:true},{title:'Lucky'},{title:'Success'},{title:'Je me souviens de tout'},{title:'Carry Me (Acoustic Version)'}]
  },
  {
    id:'heritage', title:'HÉRITAGE', year:'2024', date:'16 février 2024', kind:'collab · Dadju & Tayc', color:'#A78BFA', rgb:'167,139,250',
    mood:'Fraternité · transmission · dualité', cover:'/images/albums/heritage.svg',
    text:"Deux voix, deux familles musicales, une même obsession : laisser une trace. HÉRITAGE n'est pas une parenthèse, c'est une empreinte.",
    listenUrl:'https://music.apple.com/fr/artist/tayc/1240753121',
    tracks:[{title:'Une Semaine Pour Oublier…'},{title:'Apprends-Moi !'},{title:'Makila : Wablé'},{title:'I Love You',isLead:true},{title:'Tout Essayer ?'},{title:'Sold Out !'},{title:'Le Contrat'},{title:'Épouse-Moi'},{title:'Victoria Secret'},{title:'Loose'},{title:'Option'},{title:'One Piece'},{title:'Bocca & Cuba Libre'},{title:"La Vie D'un… / Ma Préférée"},{title:"Avant L'hiver"},{title:"Je N'ai Que Toi"}]
  },
  {
    id:'testimony', title:'TESTIMONY.', year:'2024', date:'13 décembre 2024', kind:'EP', color:'#D97706', rgb:'217,119,6',
    mood:'Vérité · deuil · lumière intérieure', cover:'/images/albums/testimony.svg', appleId:'testimony/1783384333',
    text:"TESTIMONY. ressemble à une lettre qu'on n'ose pas envoyer. C'est plus qu'un projet : c'est un acte de mémoire.",
    listenUrl:'https://music.apple.com/fr/album/testimony/1783384333',
    tracks:[{title:'Je vous ai menti'},{title:'Pōseïdøn',isLead:true},{title:'L ręmède'},{title:"J'æ aççepté",featuring:'Genezio'},{title:'Bitoumb'},{title:'Forévà',isLead:true},{title:'PrAy',featuring:'Davido'},{title:'Que toi'},{title:"D'EN HAUT"},{title:'Pōseïdøn (Spiritual version)'}]
  },
  {
    id:'joya', title:'JOŸA', year:'2026', date:'15 mai 2026', kind:'nouvel album', color:'#FFD166', rgb:'255,209,102',
    mood:'Renaissance · lumière · après la nuit', cover:'/images/albums/joya.svg',
    text:"JOŸA arrive comme une lumière après la nuit. Pas juste une sortie : un seuil, une porte, un nouveau chapitre.",
    listenUrl:'https://www.youtube.com/@Tayc',
    tracks:[{title:'Tracklist à révéler',isLead:true},{title:'À compléter à la sortie officielle'}]
  }
]

export const getAppleEmbed = (a: Album) => a.appleId ? appleEmbed(a.appleId) : ''
export const leadVideoThumb = (a: Album) => ytThumb(a.tracks.find(t=>t.youtubeId)?.youtubeId)
