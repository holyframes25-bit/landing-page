import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/content/products";
import { AppShowcase, ProductCard, productVars } from "@/components/ProductVisuals";
import StoreButtons from "@/components/StoreButtons";
import { ContactBand, Reviews } from "@/components/Sections";
import RevealOnScroll from "@/components/RevealOnScroll";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: `${product.name} | ${product.tagline}`,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: Params) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const others = products.filter((p) => p.slug !== product.slug);

  return (
    <div style={productVars(product)}>
      <section className="page-hero" style={{ paddingBottom: 0 }}>
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/products">Products</Link>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>
          <div className="product-meta" style={{ justifyContent: "center", marginBottom: 24 }}>
            <Image className="product-icon" src={product.icon} alt="" width={52} height={52} />
            <div style={{ textAlign: "left" }}>
              <b>{product.name}</b>
              <span>{product.category}</span>
            </div>
            <span className="status-chip" data-soon={product.status === "Launching soon" ? "" : undefined} style={{ marginLeft: 8 }}>
              {product.status}
            </span>
          </div>
          <AppShowcase product={product} as="h1" priority />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="facts">
            {product.facts.map((f) => (
              <div key={f.label} className="fact">
                <b>{f.value}</b>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="label">Inside {product.name}</p>
              <h2 className="h2">
                {product.headline[0]} <span style={{ color: product.accent }}>{product.headline[1]}</span>
              </h2>
            </div>
            <p className="lead">{product.summary}</p>
          </div>
          <div className="grid-3">
            {product.features.map((f, i) => (
              <RevealOnScroll key={f.title} delay={(i % 3) * 80} className="card">
                <span className="feature-dot" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18">
                    <path d="M4 9.5l3.2 3L14 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {product.gallery.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="section-head section-head--center">
              <p className="label">{product.kind === "store" ? "From the collection" : "A closer look"}</p>
              <h2 className="h2">{product.kind === "store" ? "Scripture for every wall." : "Made for Sunday morning."}</h2>
            </div>
            <div className={`gallery ${product.kind === "store" ? "gallery--photo" : ""}`}>
              {product.gallery.map((g) => (
                <figure key={g.src}>
                  <Image src={g.src} alt={g.alt} width={640} height={1138} sizes="(min-width: 900px) 280px, 45vw" />
                  <figcaption>{g.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.slug === "bible-champion" && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <div className="champ">
              <div>
                <p className="label">The journey</p>
                <h2 className="h2">Day 1 to Champion.</h2>
                <p className="lead" style={{ marginTop: 18 }}>
                  Start with day one and fifteen minutes. Build the habit, earn milestones along the
                  way, and finish all 66 books. Then wear the crown.
                </p>
                <div className="badges">
                  {product.tiles.map((src) => (
                    <Image key={src} src={src} alt="" width={120} height={120} />
                  ))}
                </div>
                <div style={{ marginTop: 32 }}>
                  <StoreButtons links={product.links} />
                </div>
              </div>
              <Image
                className="champ-figure"
                src="/products/bible-champion/champ.png"
                alt="The Bible Champion mascot celebrating"
                width={636}
                height={824}
              />
            </div>
          </div>
        </section>
      )}

      {product.slug === "praisely" && <Reviews />}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="label">More from Emmanuel Innovations</p>
              <h2 className="h2">Our other products.</h2>
            </div>
          </div>
          <div className="product-stack">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </div>
  );
}
