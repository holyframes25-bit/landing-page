import Image from "next/image";
import PlatformLogos from "@/components/PlatformLogos";

const services = [
  {
    title: "Shopify Development",
    description: "Custom Shopify stores built for performance, conversion, and growth.",
  },
  {
    title: "WooCommerce Development",
    description: "Flexible WordPress e-commerce solutions tailored to your business.",
  },
  {
    title: "BigCommerce Solutions",
    description: "Scalable storefronts with enterprise-grade features and reliability.",
  },
  {
    title: "Store Design & Branding",
    description: "Modern UI/UX and brand identity that elevates your online presence.",
  },
  {
    title: "Website Optimisation",
    description: "Speed, SEO, and conversion improvements that drive measurable results.",
  },
  {
    title: "Technical Support",
    description: "Ongoing support to keep your store secure, updated, and running smoothly.",
  },
];

const capabilities = [
  {
    title: "Platform Migration",
    tagline: "Move your store with confidence.",
    description:
      "We securely migrate products, customers, orders, and other data between platforms like Shopify, WooCommerce, and BigCommerce with minimal disruption.",
  },
  {
    title: "Integrations & Automation",
    tagline: "Keep your business connected.",
    description:
      "We integrate your online store with ERP, inventory, CRM, and other business tools to automate workflows and improve efficiency.",
  },
  {
    title: "E-commerce Store Development",
    tagline: "Launch a store built for growth.",
    description:
      "From modern storefronts to complete e-commerce solutions, we design and develop online stores that deliver seamless customer experiences.",
  },
];

const featuredWork = [
  {
    type: "project" as const,
    name: "HolyFrames",
    description:
      "Premium e-commerce experience for a Christian lifestyle and gifting brand.",
    services: ["Website Development", "E-commerce Solutions", "UI/UX Design"],
    href: "https://holyframes.in",
    logo: "/holyframes-logo-web.png",
    cta: "View Project",
    external: true,
  },
  {
    type: "project" as const,
    name: "Tiny Tags",
    description:
      "Custom online shopping experience designed for a growing retail business.",
    services: ["E-commerce Development", "Store Optimisation", "Technical Support"],
    href: "https://tinytags.in",
    logo: null,
    cta: "View Project",
    external: true,
  },
  {
    type: "cta" as const,
    name: "Digital Commerce Solutions",
    description:
      "We're continually helping businesses establish and grow their online presence.",
    href: "#contact",
    cta: "Start Your Project",
    external: false,
  },
];

export default function Home() {
  return (
    <div className="page-canvas min-h-screen">
      <header className="site-header">
        <div className="container-main site-header-inner">
          <a href="#" className="site-logo" aria-label="Emmanuel Innovations home">
            <Image
              src="/emmanuel-innovations-logo.png"
              alt="Emmanuel Innovations"
              width={280}
              height={66}
              priority
            />
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#services" className="nav-link">Services</a>
            <a href="#portfolio" className="nav-link">Portfolio</a>
            <a href="#services" className="nav-link">About</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <a href="#contact" className="btn btn-accent hidden sm:inline-flex">
            Start Your Project
          </a>
        </div>
      </header>

      <main style={{ paddingTop: 80 }}>
        <section className="section-pad border-b divider">
          <div className="container-main">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-end">
              <div className="lg:col-span-7 min-w-0">
                <p className="label mb-6">E-commerce &amp; Digital Commerce</p>
                <h1 className="heading-display">
                  Building modern e-commerce experiences
                </h1>
              </div>
              <div className="lg:col-span-5">
                <p className="text-body mb-6">
                  We help businesses establish and grow their online presence through
                  Shopify, WooCommerce, BigCommerce, and custom e-commerce solutions.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#portfolio" className="btn btn-accent">View Our Work</a>
                  <a href="#contact" className="btn btn-outline">Contact Us</a>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-10 border-t divider">
              <PlatformLogos />
            </div>
          </div>
        </section>

        <section id="services" className="section-pad border-b divider">
          <div className="container-main">
            <div className="section-header">
              <div className="section-header-title">
                <p className="label mb-4">What We Do</p>
                <h2 className="heading-section">End-to-end digital commerce</h2>
              </div>
              <p className="text-body">
                Emmanuel Innovations helps businesses establish and grow their online
                presence. From store setup to ongoing optimisation, we provide the
                technical and creative support needed to sell online with confidence.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service) => (
                <div key={service.title} className="service-cell">
                  <h3 className="text-[15px] font-semibold text-carbon-vellum mb-2">
                    {service.title}
                  </h3>
                  <p className="text-meta">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="section-pad border-b divider">
          <div className="container-main">
            <div className="section-header">
              <div className="section-header-title">
                <p className="label mb-4">Connected Commerce</p>
                <h2 className="heading-section">Build. Connect. Scale.</h2>
              </div>
              <p className="text-body">
                We help businesses create connected e-commerce experiences by building
                online stores, migrating platforms, and integrating essential business systems.
              </p>
            </div>

            <div className="capabilities-grid">
              {capabilities.map((item) => (
                <div key={item.title} className="capability-cell">
                  <h3 className="text-[15px] font-semibold text-carbon-vellum mb-2">
                    {item.title}
                  </h3>
                  <p className="capability-tagline">{item.tagline}</p>
                  <p className="text-meta">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="portfolio" className="section-pad border-b divider">
          <div className="container-main">
            <div className="section-header section-header--single">
              <div className="section-header-title">
                <h2 className="heading-section">Featured Work</h2>
                <p className="text-body mt-4">
                  A selection of businesses and digital commerce projects we&apos;ve helped
                  bring online.
                </p>
              </div>
            </div>

            <div className="portfolio-scroll-outer">
              <div className="portfolio-track">
                {featuredWork.map((item) => {
                  const cardContent = (
                    <>
                      {item.type === "project" && item.logo ? (
                        <Image
                          src={item.logo}
                          alt=""
                          width={48}
                          height={48}
                          className="portfolio-card-logo"
                        />
                      ) : item.type === "project" ? (
                        <div className="portfolio-card-icon" aria-hidden />
                      ) : null}
                      <h3 className="portfolio-card-title">{item.name}</h3>
                      <p className="text-meta">{item.description}</p>
                      {item.type === "project" && (
                        <div className="portfolio-card-services">
                          <p className="portfolio-services-label">Services</p>
                          <ul className="portfolio-services-list">
                            {item.services.map((service) => (
                              <li key={service}>{service}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <span className="label portfolio-card-action">{item.cta} →</span>
                    </>
                  );

                  const cardClass =
                    item.type === "cta"
                      ? "portfolio-card portfolio-card--invite"
                      : "portfolio-card";

                  if (item.external) {
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClass}
                      >
                        {cardContent}
                      </a>
                    );
                  }

                  return (
                    <a key={item.name} href={item.href} className={cardClass}>
                      {cardContent}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-pad">
          <div className="container-main">
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 min-w-0">
                <p className="label mb-4">Get in Touch</p>
                <h2 className="heading-section mb-4">Start your project</h2>
                <p className="text-body">
                  Tell us about your business and we will respond within one business day.
                </p>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <div className="surface-card-halo p-8">
                  <p className="text-meta mb-2">Email</p>
                  <a
                    href="mailto:contact@emmanuelinnovations.com"
                    className="text-[16px] font-medium text-iris-glow hover:underline underline-offset-4 break-all"
                  >
                    contact@emmanuelinnovations.com
                  </a>
                  <p className="text-meta mt-6">
                    WhatsApp:{" "}
                    <a
                      href="https://wa.me/918431503996"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ash hover:text-carbon-vellum transition-colors"
                    >
                      +91 84315 03996
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer border-t divider bg-void">
        <div className="container-main py-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <a href="#" className="site-logo" aria-label="Emmanuel Innovations home">
              <Image
                src="/emmanuel-innovations-logo.png"
                alt="Emmanuel Innovations"
                width={240}
                height={56}
              />
            </a>
            <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
              <a href="#services" className="nav-link text-[13px]">Services</a>
              <a href="#portfolio" className="nav-link text-[13px]">Portfolio</a>
              <a href="#services" className="nav-link text-[13px]">About</a>
              <a href="#contact" className="nav-link text-[13px]">Contact</a>
            </nav>
          </div>
          <div className="mt-8 pt-6 border-t divider flex flex-col sm:flex-row sm:justify-between gap-2">
            <p className="text-meta text-[12px]">
              © {new Date().getFullYear()} Emmanuel Innovations. All rights reserved.
            </p>
            <p className="text-meta text-[12px]">
              Site by{" "}
              <a
                href="https://infini8tystudio.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ash hover:text-carbon-vellum transition-colors"
              >
                Infini8ty Studio
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
