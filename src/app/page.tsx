import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  CHALKY_PLAY,
  CHAMPION_IOS,
  CHAMPION_PLAY,
  CONTACT_EMAIL,
  PRAISELY_IOS,
  PRAISELY_PLAY,
  WHATSAPP,
  reviews,
} from "@/content/products";
import { LogoMark } from "@/components/EmmanuelLogo";

const nav = [
  { href: "#products", label: "Products" },
  { href: "#technology", label: "Technology" },
  { href: "#reviews", label: "Reviews" },
];

const apps = [
  {
    id: "bible-champion",
    page: "/products/bible-champion",
    name: "The Bible Champion",
    label: "Bible | iOS + Android",
    line: "Read the whole Bible, one day at a time.",
    stat: "1,189",
    unit: ["chapters, about", "10 minutes a day"],
    icon: "/products/bible-champion/icon.png",
    scene: "/home/dawn.jpg",
    screen: { src: "/home/screen-bible-champion.jpg", height: 1381, alt: "The Bible Champion app, today’s reading and streak" },
    stores: [
      { label: "App Store", href: CHAMPION_IOS },
      { label: "Google Play", href: CHAMPION_PLAY },
    ],
  },
  {
    id: "praisely",
    page: "/products/praisely",
    name: "Praisely",
    label: "Songbook | iOS + Android",
    line: "Worship songs in your own language.",
    stat: "500+",
    unit: ["songs in", "8 languages"],
    icon: "/products/praisely/icon.png",
    scene: "/home/lavender.jpg",
    screen: {
      src: "/home/screen-praisely.jpg",
      height: 1336,
      alt: "Praisely app, Tamil lyrics with English letters below each line",
    },
    stores: [
      { label: "App Store", href: PRAISELY_IOS },
      { label: "Google Play", href: PRAISELY_PLAY },
    ],
  },
  {
    id: "chalky",
    name: "Chalky",
    label: "Kids learning | Android",
    line: "A slate for first letters, numbers and sums.",
    stat: "30",
    unit: ["languages", "to trace"],
    icon: "/products/chalky/icon.png",
    scene: "/home/meadow.jpg",
    screen: { src: "/home/screen-chalky.jpg", height: 1391, alt: "Chalky app, tracing the letter A on a slate" },
    stores: [{ label: "Google Play", href: CHALKY_PLAY }],
  },
];

const [champion, praisely, chalky] = apps;

const frames = [
  { src: "/products/holyframes/frame-1.jpg", alt: "Framed Joshua 1:9 print above a desk" },
  { src: "/products/holyframes/frame-2.jpg", alt: "Framed Psalm 91:2 print" },
  { src: "/products/holyframes/frame-4.jpg", alt: "Framed Isaiah 40:31 print" },
];

const tech = [
  { icon: "react", name: "React Native", use: "iOS + Android apps" },
  { icon: "nextdotjs", name: "Next.js", use: "Websites" },
  { icon: "swift", name: "Swift", use: "iOS widgets" },
  { icon: "nestjs", name: "NestJS", use: "APIs" },
  { icon: "shopify", name: "Shopify", use: "Online stores" },
  { icon: "cloudflare", name: "Cloudflare", use: "Hosting" },
  { icon: "expo", name: "Expo", use: "App releases" },
  { icon: "postgresql", name: "PostgreSQL", use: "Data" },
];

const Arrow = () => (
  <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
  </svg>
);

function External({ href, glass, children }: { href: string; glass?: boolean; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`home-btn ${glass ? "home-btn--glass" : ""}`}>
      {children} <Arrow />
    </a>
  );
}

function Phone({ screen, sizes, priority }: { screen: (typeof apps)[number]["screen"]; sizes: string; priority?: boolean }) {
  return (
    <div className="home-phone">
      <Image
        src={screen.src}
        alt={screen.alt}
        width={640}
        height={screen.height}
        quality={90}
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}

function Scene({ src, className }: { src: string; className: string }) {
  return (
    <div className={`home-scene ${className}`} aria-hidden="true">
      <Image src={src} alt="" fill sizes="100vw" />
    </div>
  );
}

function SectionHead({ label, title }: { label: string; title: string }) {
  return (
    <div className="home-head">
      <p className="home-label home-label--dot">{label}</p>
      <h2 className="home-h2">{title}</h2>
    </div>
  );
}

/** One download per device: the browser picks the phone or the desktop artwork. */
function HeroScene() {
  const common = { alt: "", sizes: "100vw", priority: true };
  const desktop = getImageProps({ ...common, src: "/home/hero-desktop.jpg", width: 2000, height: 1180 }).props;
  const phone = getImageProps({ ...common, src: "/home/hero-mobile.jpg", width: 860, height: 1900 }).props;
  return (
    <picture className="home-scene home-scene--hero">
      <source media="(min-width: 900px)" srcSet={desktop.srcSet} sizes="100vw" />
      <img {...phone} alt="" />
    </picture>
  );
}

export default function Home() {
  return (
    <div className="home" id="top">
      <header className="home-wrap home-header">
        <div className="home-bar home-glass">
          <a href="#top" className="home-logo" aria-label="Emmanuel Innovations home">
            <LogoMark />
            <span>
              Emmanuel
              <span>Innovations</span>
            </span>
          </a>
          <nav className="home-nav" aria-label="Main">
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="home-btn home-btn--small">
            Get in touch
          </a>
        </div>
      </header>
      <main>
        <div className="home-hero">
          <HeroScene />
          <section className="home-wrap home-intro">
            <div className="home-intro-copy">
              <h1>
                Building Technology With Purpose. <span>Creating Innovation With Impact.</span>
              </h1>
              <p>Creating innovative technology that inspires, connects, and makes a difference.</p>
              <div className="home-actions">
                <a href="#products" className="home-btn">
                  See our apps
                </a>
                <a href="#contact" className="home-btn home-btn--glass home-btn--dark">
                  Get in touch
                </a>
              </div>
            </div>
            <div className="home-stage">
              <div className="home-side home-side--left">
                <Phone screen={praisely.screen} sizes="230px" />
              </div>
              <div className="home-side home-side--right">
                <Phone screen={chalky.screen} sizes="230px" />
              </div>
              <div className="home-front">
                <Phone screen={champion.screen} sizes="270px" priority />
              </div>
            </div>
          </section>
        </div>

        <section id="products" className="home-wrap home-products">
          <SectionHead label="Products" title="Products we built" />
          {apps.map((app) => (
            <article key={app.id} id={app.id} className="home-product">
              <Scene src={app.scene} className={`home-scene--${app.id}`} />
              <div className="home-product-row">
                <Phone screen={app.screen} sizes="286px" />
                <div className="home-panel home-glass">
                  <div className="home-panel-top">
                    <Image src={app.icon} alt="" width={40} height={40} />
                    <p className="home-label">{app.label}</p>
                  </div>
                  <h3>{app.page ? <Link href={app.page}>{app.name}</Link> : app.name}</h3>
                  <p className="home-line">{app.line}</p>
                  <p className="home-stat">
                    <b>{app.stat}</b>
                    <span>
                      {app.unit[0]}
                      <br />
                      {app.unit[1]}
                    </span>
                  </p>
                  <div className="home-actions home-actions--stores">
                    {app.stores.map((s, i) => (
                      <External key={s.label} href={s.href} glass={i > 0}>
                        {s.label}
                      </External>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
          <article id="holyframes" className="home-store">
            <div className="home-store-photos">
              {frames.map((f) => (
                <Image key={f.src} src={f.src} alt={f.alt} width={640} height={896} sizes="(min-width: 900px) 427px, 100vw" />
              ))}
            </div>
            <div className="home-store-bar home-glass">
              <div>
                <p className="home-label">Shopify store</p>
                <h3>
                  <Link href="/products/holyframes">HolyFrames</Link>
                </h3>
              </div>
              <External href="https://holyframes.in">Visit store</External>
            </div>
          </article>
        </section>

        <section id="technology" className="home-section">
          <Scene src="/home/meadow.jpg" className="home-scene--technology" />
          <div className="home-wrap home-section-body">
            <SectionHead label="Technology" title="What we build with" />
            <ul className="home-tech">
              {tech.map((t) => (
                <li key={t.name} className="home-glass">
                  <Image src={`/logos/tech/${t.icon}.svg`} alt="" width={32} height={32} />
                  <div>
                    {t.name}
                    <span className="home-label">{t.use}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="reviews" className="home-section">
          <Scene src="/home/lavender.jpg" className="home-scene--reviews" />
          <div className="home-wrap home-section-body">
            <SectionHead label="Testimonials" title="What people say" />
            <div className="home-quotes" tabIndex={0} role="group" aria-label="Customer reviews">
              {reviews.map((r) => (
                <figure key={r.author} className="home-glass">
                  <blockquote>“{r.excerpt}”</blockquote>
                  <figcaption>
                    {r.author}
                    <span className="home-label">{r.source.replace(" · ", " | ")}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <div id="contact" className="home-section">
          <Scene src="/home/dawn.jpg" className="home-scene--contact" />
          <div className="home-wrap home-contact">
            <section className="home-contact-panel home-glass">
              <div>
                <h2 className="home-h2">
                  Have an Idea? <span>Let’s Bring It to Life.</span>
                </h2>
                <p>From concept to creation, we’re here to turn your ideas into innovative digital experiences.</p>
              </div>
              <div className="home-actions">
                <a href={`mailto:${CONTACT_EMAIL}`} className="home-btn">
                  Let’s Talk
                </a>
                <External href={WHATSAPP.href} glass>
                  WhatsApp
                </External>
              </div>
            </section>
            <footer className="home-footer">
              <p className="home-label">© {new Date().getFullYear()} Emmanuel Innovations</p>
              <nav aria-label="Footer">
                {nav.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </nav>
            </footer>
          </div>
        </div>
      </main>
    </div>
  );
}
