// Single source of truth for the three Emmanuel Innovations products.
// Store status checked 2027-01-02: Praisely and The Bible Champion are live on both
// stores. Chalky is on Google Play only and has no product page yet.

export type StoreLink =
  | { kind: "google-play"; href: string }
  | { kind: "app-store"; href: string }
  | { kind: "app-store-soon" }
  | { kind: "waitlist"; href: string }
  | { kind: "shop"; href: string; label: string };

export type Feature = { title: string; body: string };

// excerpt: an unedited run of words from quote, for tight layouts.
export type Review = { quote: string; excerpt: string; author: string; source: string; date: string };

export type Product = {
  slug: "praisely" | "bible-champion" | "holyframes";
  name: string;
  category: string;
  kind: "app" | "store";
  status: string;
  tagline: string;
  headline: [string, string];
  summary: string;
  website: string;
  accent: string;
  accentSoft: string;
  icon: string;
  hero: { src: string; alt: string; width: number; height: number; inPhone: boolean };
  tiles: string[];
  gallery: { src: string; alt: string; caption: string }[];
  facts: { value: string; label: string }[];
  features: Feature[];
  links: StoreLink[];
};

export const PRAISELY_PLAY = "https://play.google.com/store/apps/details?id=praisely.app";
export const PRAISELY_IOS = "https://apps.apple.com/app/id6831782908";
export const CHAMPION_PLAY = "https://play.google.com/store/apps/details?id=com.emmanuelinnovations.biblechampion";
export const CHAMPION_IOS = "https://apps.apple.com/app/id6832643881";
export const CHALKY_PLAY = "https://play.google.com/store/apps/details?id=com.emmanuelinnovations.chalky";

export const products: Product[] = [
  {
    slug: "praisely",
    name: "Praisely",
    category: "Christian songbook app",
    kind: "app",
    status: "On iPhone and Android",
    tagline: "Worship songs in your language.",
    headline: ["One faith.", "Many voices."],
    summary:
      "A free Christian songbook for churches, worship teams and anyone who loves to sing. Find a song in seconds, sing it in your own script or in English letters, and plan Sunday with shared setlists.",
    website: "https://www.praisely.online/",
    accent: "#6b4cf6",
    accentSoft: "#efeafe",
    icon: "/products/praisely/icon.png",
    hero: {
      src: "/products/praisely/screen-01-home.jpg",
      alt: "Praisely app home screen with songs in eight languages",
      width: 1080,
      height: 1920,
      inPhone: true,
    },
    tiles: [
      "/products/praisely/00-hero.jpg",
      "/products/praisely/01-setlists.jpg",
      "/products/praisely/04-search.jpg",
      "/products/praisely/05-languages.jpg",
      "/products/praisely/06-bookmarks.jpg",
      "/products/praisely/07-share-setlist.jpg",
    ],
    gallery: [
      { src: "/products/praisely/01-setlists.jpg", alt: "Setlists screen", caption: "Plan every service with setlists" },
      { src: "/products/praisely/05-languages.jpg", alt: "Song lyrics in original script", caption: "Read the original, or sing in English letters" },
      { src: "/products/praisely/04-search.jpg", alt: "Song search", caption: "Find any song in seconds" },
      { src: "/products/praisely/07-share-setlist.jpg", alt: "Sharing a setlist", caption: "Share the setlist with your choir" },
    ],
    facts: [
      { value: "500+", label: "songs" },
      { value: "8", label: "languages" },
      { value: "5.0★", label: "on Google Play" },
      { value: "0", label: "ads, ever" },
    ],
    features: [
      { title: "Search by anything", body: "Title, a line of the lyrics or the song number. The right song in seconds." },
      { title: "Your script or English letters", body: "English, Hindi, Telugu, Tamil, Kannada, Malayalam, Spanish and Hebrew, side by side if you like." },
      { title: "Setlists for Sunday", body: "Group songs with key, tempo and notes, drag to reorder, and present full screen." },
      { title: "Works offline", body: "Bookmarked songs and saved setlists open without internet." },
      { title: "Made for the stage", body: "Adjust text size, font and spacing. Light and dark themes." },
      { title: "Synced everywhere", body: "Sign in with Google and your bookmarks follow you to praisely.online." },
    ],
    links: [{ kind: "app-store", href: PRAISELY_IOS }, { kind: "google-play", href: PRAISELY_PLAY }],
  },
  {
    slug: "bible-champion",
    name: "The Bible Champion",
    category: "Bible reading app",
    kind: "app",
    status: "On iPhone and Android",
    tagline: "Complete the Bible. One chapter at a time.",
    headline: ["Complete the Bible.", "One chapter at a time."],
    summary:
      "Fifteen minutes a day for 365 days. A guided plan from Genesis to Revelation, with streaks, progress, achievements and exams that turn reading into a lasting habit.",
    website: "https://www.thebiblechampion.com/",
    accent: "#b4561f",
    accentSoft: "#f8ece3",
    icon: "/products/bible-champion/icon.png",
    hero: {
      src: "/products/bible-champion/app-mockup.png",
      alt: "The Bible Champion app showing today's reading and reading streaks",
      width: 1100,
      height: 1534,
      inPhone: false,
    },
    tiles: [
      "/products/bible-champion/badge-first-step.png",
      "/products/bible-champion/badge-rhythm-30.png",
      "/products/bible-champion/badge-gospel-sprinter.png",
      "/products/bible-champion/badge-bible-champion.png",
    ],
    gallery: [],
    facts: [
      { value: "15", label: "minutes a day" },
      { value: "365", label: "day reading plan" },
      { value: "66", label: "books" },
      { value: "1,189", label: "chapters" },
    ],
    features: [
      { title: "Guided 365 day plan", body: "A clear daily path from Genesis to Revelation." },
      { title: "Track your progress", body: "Completion percentage and reading history at a glance." },
      { title: "Daily streaks", body: "Streak tracking that keeps you coming back and builds the habit." },
      { title: "Earn achievements", body: "Celebrate milestones as you move through Scripture." },
      { title: "Take Bible exams", body: "Test what you have learned after each section." },
      { title: "Become a Champion", body: "Finish the journey and wear the crown." },
    ],
    links: [{ kind: "app-store", href: CHAMPION_IOS }, { kind: "google-play", href: CHAMPION_PLAY }],
  },
  {
    slug: "holyframes",
    name: "HolyFrames",
    category: "Christian wall art store",
    kind: "store",
    status: "Shop online",
    tagline: "God's Word, in your language.",
    headline: ["Fill your home", "with His Word."],
    summary:
      "Bible verse frames, Christian wall art and meaningful gifts in English, Telugu, Hindi, Kannada and Tamil, or printed with the verse you choose.",
    website: "https://holyframes.in",
    accent: "#1c1a17",
    accentSoft: "#f1ece4",
    icon: "/holyframes-logo-web.png",
    hero: {
      src: "/products/holyframes/frame-1.jpg",
      alt: "Joshua 1:9 verse frame on a wall above a desk",
      width: 640,
      height: 896,
      inPhone: false,
    },
    tiles: [
      "/products/holyframes/frame-2.jpg",
      "/products/holyframes/frame-3.jpg",
      "/products/holyframes/frame-4.jpg",
      "/products/holyframes/frame-5.jpg",
      "/products/holyframes/frame-6.jpg",
      "/products/holyframes/frame-7.jpg",
      "/products/holyframes/frame-8.jpg",
    ],
    gallery: [
      { src: "/products/holyframes/frame-2.jpg", alt: "Psalm 91:2 frame", caption: "He is my refuge. Psalm 91:2" },
      { src: "/products/holyframes/frame-3.jpg", alt: "Matthew 5:8 frame", caption: "Blessed are the pure in heart. Matthew 5:8" },
      { src: "/products/holyframes/frame-4.jpg", alt: "Isaiah 40:31 frame", caption: "Renew their strength. Isaiah 40:31" },
      { src: "/products/holyframes/frame-6.jpg", alt: "Psalm 37:4 frame", caption: "Delight yourself in the Lord. Psalm 37:4" },
    ],
    facts: [
      { value: "5", label: "languages" },
      { value: "Custom", label: "verse printing" },
      { value: "Gifts", label: "& wedding frames" },
      { value: "₹399", label: "frames from" },
    ],
    features: [
      { title: "Shop by language", body: "English, Telugu, Hindi, Kannada and Tamil scripture frames." },
      { title: "Your verse, your frame", body: "Choose any verse and we print it for you." },
      { title: "Gifts that mean more", body: "Wedding, family and seasonal collections. Give His Word." },
      { title: "Made to last", body: "Premium frames finished for the wall or the desk." },
    ],
    links: [{ kind: "shop", href: "https://holyframes.in", label: "Shop HolyFrames" }],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// Real Google Play reviews of Praisely (verified reviews, Oct 2026). Wording and
// spelling are the reviewers' own; only spacing after full stops and trailing
// emoji were tidied. Never edit these into something a reviewer did not say.
export const reviews: Review[] = [
  {
    quote:
      "Praise the lord! praisely app is a blessing. very good collection of worship songs with clear lyrics. very helpful for worship leaders and chruch members. highly recommended!",
    excerpt: "praisely app is a blessing. very good collection of worship songs with clear lyrics.",
    author: "Swapna Gracy",
    source: "Praisely · Google Play",
    date: "28 Oct 2026",
  },
  {
    quote:
      "best app to find all types of Christian songs you can see songs in many Languages easy to access the songs 😄",
    excerpt: "best app to find all types of Christian songs",
    author: "Dhanush P",
    source: "Praisely · Google Play",
    date: "27 Oct 2026",
  },
  {
    quote:
      "it's very nice thing to get all languages in one aap we are listening all kind of songs in one aap 🎧🎸",
    excerpt: "it's very nice thing to get all languages in one aap",
    author: "Samuel ravi",
    source: "Praisely · Google Play",
    date: "27 Oct 2026",
  },
];

export const CONTACT_EMAIL = "contact@emmanuelinnovations.com";
export const WHATSAPP = { href: "https://wa.me/918431503996", label: "+91 84315 03996" };
