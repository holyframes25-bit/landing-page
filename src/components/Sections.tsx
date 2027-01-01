import Image from "next/image";
import { CONTACT_EMAIL, WHATSAPP, reviews } from "@/content/products";
import { LogoMark } from "./EmmanuelLogo";
import RevealOnScroll from "./RevealOnScroll";

const engineering = [
  {
    id: "01",
    title: "Mobile apps",
    body: "iOS and Android apps from one codebase, with offline storage and account sync. The stack behind Praisely and The Bible Champion.",
    tech: ["React Native", "Expo", "TypeScript", "Offline sync", "Google sign in"],
  },
  {
    id: "02",
    title: "Web platforms",
    body: "Fast, search friendly web apps that share accounts and data with the mobile apps.",
    tech: ["Next.js", "React", "Node.js", "Postgres", "REST APIs"],
  },
  {
    id: "03",
    title: "Commerce",
    body: "Online stores built to sell, from catalogue and checkout to fulfilment. The same craft that runs HolyFrames.",
    tech: ["Shopify", "WooCommerce", "BigCommerce", "Payments"],
  },
  {
    id: "04",
    title: "Integrations and cloud",
    body: "Stores and apps connected to ERP, inventory and CRM systems, running on managed cloud infrastructure.",
    tech: ["ERP and CRM", "Automation", "Google Cloud", "Firebase"],
  },
];

const stack = [
  { name: "React Native" },
  { name: "Next.js" },
  { name: "TypeScript" },
  { name: "Node.js" },
  { name: "Postgres" },
  { name: "Shopify", src: "/logos/shopify.svg" },
  { name: "WooCommerce", src: "/logos/woocommerce.svg" },
  { name: "BigCommerce", src: "/logos/bigcommerce.svg" },
  { name: "Google Cloud", src: "/logos/google.svg" },
];

export function StackStrip() {
  return (
    <div className="stack" aria-label="Technologies we use">
      <span className="stack-title">Built with</span>
      {stack.map((t) => (
        <span key={t.name} className="chip">
          {t.src && <Image src={t.src} alt="" width={16} height={16} style={{ width: "auto", height: 16 }} />}
          {t.name}
        </span>
      ))}
    </div>
  );
}

export function Engineering() {
  return (
    <section id="engineering" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="label">
              <b>01</b> Engineering
            </p>
            <h2 className="h2">One team, the whole stack.</h2>
          </div>
          <p className="lead">
            We design, build and operate every layer of our products ourselves: the apps, the web,
            the stores and the systems that connect them. The same team also builds for partners.
          </p>
        </div>
        <div className="eng-grid">
          {engineering.map((e) => (
            <div key={e.id} className="eng-cell">
              <span className="mono">{e.id}</span>
              <h3>{e.title}</h3>
              <p>{e.body}</p>
              <ul className="tech-list">
                {e.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Listen", body: "Every product starts with a real need: a worship team, a reader, a family." },
  { title: "Design", body: "We shape the experience until it is simple enough to use on a Sunday morning." },
  { title: "Build", body: "Apps, web and commerce engineered together and tested on real devices." },
  { title: "Launch and grow", body: "We ship, read every review and keep releasing improvements." },
];

export function About() {
  return (
    <section id="about" className="section section--rule">
      <div className="container">
        <div className="about">
          <RevealOnScroll className="about-panel">
            <div>
              <p className="label">About us</p>
              <h2 className="h2">
                Emmanuel.
                <br />
                God with us.
              </h2>
            </div>
            <p>The name is the mission: technology that keeps faith close in everyday life.</p>
            <LogoMark />
          </RevealOnScroll>
          <div className="about-copy">
            <p>
              Emmanuel Innovations is a product company. We design, build and run our own apps and
              stores, and we put the same care into each one.
            </p>
            <p>
              We started out engineering ecommerce platforms and integrations for other businesses.
              Today that experience powers products of our own. Praisely brings worship songs to
              churches in eight languages, The Bible Champion helps readers finish the whole Bible,
              and HolyFrames puts God&apos;s Word on the walls of homes.
            </p>
            <div className="steps">
              {steps.map((s, i) => (
                <div key={s.title} className="step">
                  <span className="mono">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Reviews({ number }: { number?: string }) {
  return (
    <section id="testimonials" className="section section--rule">
      <div className="container">
        <div className="section-head section-head--center">
          <p className="label">
            {number && <b>{number}</b>} Testimonials
          </p>
          <h2 className="h2">Rated 5.0 on Google Play.</h2>
          <p className="lead">Real reviews of Praisely, in the reviewers&apos; own words.</p>
        </div>
        <div className="grid-3">
          {reviews.map((r, i) => (
            <RevealOnScroll key={r.author} delay={i * 90} className="card review">
              <div>
                <div className="stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
                <blockquote>“{r.quote}”</blockquote>
              </div>
              <footer>
                <span className="avatar" aria-hidden="true">
                  {r.author[0]}
                </span>
                <div>
                  <b style={{ fontWeight: 600 }}>{r.author}</b>
                  <span>
                    {r.source} · {r.date}
                  </span>
                </div>
              </footer>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Are your apps free?",
    a: "Praisely is free and has no ads. The Bible Champion is launching soon. Join the waitlist on its website to hear first.",
  },
  {
    q: "Where can I download Praisely?",
    a: "Praisely is on Google Play for Android today, and on the web at praisely.online. The iPhone version is coming soon to the App Store.",
  },
  {
    q: "Which languages does Praisely support?",
    a: "English, Hindi, Telugu, Tamil, Kannada, Malayalam, Spanish and Hebrew, in the original script, in English letters, or both side by side. New songs are added every week.",
  },
  {
    q: "When does The Bible Champion launch?",
    a: "Soon. Join the waitlist at thebiblechampion.com and you will be among the first to know when it goes live.",
  },
  {
    q: "Does HolyFrames print custom verses?",
    a: "Yes. Choose any verse and language and HolyFrames prints it for you, alongside ready made collections and gifts at holyframes.in.",
  },
  {
    q: "Do you still build for other businesses?",
    a: "Yes. We partner on apps, web platforms, ecommerce and integrations. Tell us what you have in mind.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="section section--rule">
      <div className="container">
        <div className="faq">
          <div>
            <p className="label">FAQ</p>
            <h2 className="h2">Questions, answered.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Something else? Write to{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--brand)", fontWeight: 500 }}>
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq-item" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section id="contact" className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="cta-band">
          <p className="label">Get in touch</p>
          <h2 className="h2">Have an idea worth building?</h2>
          <p className="lead">
            Partnerships, feedback on our apps, or a project of your own. We reply within one
            business day.
          </p>
          <div className="hero-actions hero-actions--center" style={{ marginTop: 0 }}>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-light">
              {CONTACT_EMAIL}
            </a>
            <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              WhatsApp {WHATSAPP.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
