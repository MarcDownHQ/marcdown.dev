export type Lang = 'en' | 'fr';
type Text = Record<Lang, string>;

export const company = {
  name: 'MarcDown',
  form: { en: 'simplified joint-stock company (SAS)', fr: 'société par actions simplifiée (SAS)' } as Text,
  capital: { en: '€900', fr: '900 €' } as Text,
  rcs: '132 937 830 R.C.S. Lyon',
  siren: '132 937 830',
  euid: 'FR6901.132937830',
  email: 'contact@marcdown.dev',
};

export const host = {
  name: 'Cloudflare, Inc.',
  address: '101 Townsend Street, San Francisco, CA 94107, United States',
  url: 'https://www.cloudflare.com',
};

export type App = {
  id: string;
  name: string;
  icon: string;
  platforms: string[];
  blurb: Text;
  site?: { url: string; kind: 'website' | 'app' };
  source?: string;
};

export const apps: App[] = [
  {
    id: 'nostragoalus',
    name: 'Nostragoalus',
    icon: '/apps/nostragoalus.png',
    platforms: ['Web', 'iOS', 'Android'],
    blurb: {
      en: 'Predict football scores with your friends and earn points for how close you get.',
      fr: 'Pronostiquez les scores de foot entre amis et marquez des points selon votre précision.',
    },
    site: { url: 'https://nostragoalus.marcdown.dev', kind: 'website' },
    source: 'https://github.com/MarcDownHQ/Nostragoalus',
  },
  {
    id: 'rocket-vibe',
    name: 'Rocket Vibe',
    icon: '/apps/rocket-vibe.png',
    platforms: ['Linux', 'Windows', 'macOS', 'Android'],
    blurb: {
      en: 'A fast, native chat client for Rocket.Chat and Mattermost, with all your accounts side by side.',
      fr: 'Un client de messagerie natif et rapide pour Rocket.Chat et Mattermost, avec tous vos comptes côte à côte.',
    },
    site: { url: 'https://rocket-vibe.marcdown.dev', kind: 'website' },
    source: 'https://github.com/MarcDownHQ/rocket-vibe',
  },
  {
    id: 'nightglass',
    name: 'Nightglass',
    icon: '/apps/nightglass.png',
    platforms: ['macOS', 'Windows', 'Linux'],
    blurb: {
      en: 'An IPTV player for M3U playlists and Xtream Codes: live TV, films, series and replay.',
      fr: 'Un lecteur IPTV pour les playlists M3U et Xtream Codes : TV en direct, films, séries et replay.',
    },
    source: 'https://github.com/MarcDownHQ/nightglass',
  },
  {
    id: 'blossom',
    name: 'BlosSom',
    icon: '/apps/blossom.png',
    platforms: ['iOS', 'Android'],
    blurb: {
      en: 'Scan documents with your phone, then share, save or print them as a PDF or as photos.',
      fr: 'Numérisez vos documents avec votre téléphone, puis partagez, enregistrez ou imprimez-les en PDF ou en photos.',
    },
    site: { url: 'https://blossom.marcdown.dev', kind: 'website' },
  },
  {
    id: 'yaek',
    name: 'Yaek',
    icon: '/apps/yaek.svg',
    platforms: ['iOS', 'Android'],
    blurb: {
      en: 'Read Thai offline: every word separated, sounded out with its tone and translated into English.',
      fr: 'Lisez le thaï hors ligne : chaque mot séparé, prononcé avec son ton et traduit en anglais.',
    },
    site: { url: 'https://yaek.marcdown.dev', kind: 'website' },
  },
  {
    id: 'wyrmyon',
    name: 'wyrmyon',
    icon: '/apps/wyrmyon.png',
    platforms: ['Linux', 'macOS', 'Windows', 'Android'],
    blurb: {
      en: 'Send files and folders to another device with a short code. Works with magic-wormhole.',
      fr: 'Envoyez fichiers et dossiers vers un autre appareil avec un code court. Compatible magic-wormhole.',
    },
    source: 'https://github.com/MarcDownHQ/wyrmyon',
  },
  {
    id: 'coincherie',
    name: 'La Coincherie',
    icon: '/apps/coincherie.svg',
    platforms: ['Web', 'Android'],
    blurb: {
      en: 'Online coinche for four friends, cameras on, played with your own house rules.',
      fr: 'La coinche en ligne entre amis, caméras allumées, avec vos propres règles maison.',
    },
    site: { url: 'https://coincherie.marcdown.dev', kind: 'website' },
  },
];

export const inTheWorks = ['Donjon', 'Herse', 'Rackmancy', 'Magister', 'Tacite'];

export const routes = {
  home: { en: '/', fr: '/fr/' },
  legal: { en: '/legal/', fr: '/fr/mentions-legales/' },
  privacy: { en: '/privacy/', fr: '/fr/confidentialite/' },
} satisfies Record<string, Text>;

export type Route = keyof typeof routes;

export const ui = {
  en: {
    tagline:
      'An independent software publisher in Lyon, France. We make apps for phones, desktops and the web, and keep looking after them once they ship.',
    apps: 'Apps',
    wip: 'In the works',
    wipNote: 'Not public yet.',
    contact: 'Contact',
    contactNote: 'Questions, support or business enquiries:',
    source: 'Source code',
    website: 'Website',
    openApp: 'Open the app',
    legal: 'Legal notice',
    privacy: 'Privacy',
    switchLabel: 'Français',
    switchTitle: 'Lire en français',
    platforms: 'Platforms',
    view: 'View',
    viewPage: 'Page',
    viewSource: 'Source',
  },
  fr: {
    tagline:
      'Un éditeur de logiciels indépendant à Lyon. Nous créons des applications mobiles, de bureau et web, et nous continuons de les entretenir après leur sortie.',
    apps: 'Applications',
    wip: 'En préparation',
    wipNote: 'Pas encore publiés.',
    contact: 'Contact',
    contactNote: 'Questions, assistance ou demandes professionnelles :',
    source: 'Code source',
    website: 'Site web',
    openApp: "Ouvrir l'app",
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    switchLabel: 'English',
    switchTitle: 'Read in English',
    platforms: 'Plateformes',
    view: 'Affichage',
    viewPage: 'Page',
    viewSource: 'Source',
  },
} satisfies Record<Lang, Record<string, string>>;
