import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Product } from "@/content/products";
import StoreButtons from "./StoreButtons";

export const productVars = (p: Product) =>
  ({ "--accent": p.accent, "--soft": p.accentSoft }) as CSSProperties;

const StatusIcons = () => (
  <svg viewBox="0 0 46 12" aria-hidden="true">
    <rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor" />
    <rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor" />
    <rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor" />
    <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
    <rect x="23" y="1" width="20" height="10" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
    <rect x="25" y="3" width="15" height="6" rx="1.5" fill="currentColor" />
    <rect x="44" y="4" width="1.6" height="4" rx="0.8" fill="currentColor" />
  </svg>
);

/** A phone frame that shows the whole screenshot at its own 9:16 ratio, never cropped. */
export function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>9:41</span>
          <StatusIcons />
        </div>
        <Image
          src={src}
          alt={alt}
          width={1080}
          height={1920}
          quality={90}
          priority={priority}
          sizes="(min-width: 1024px) 290px, 260px"
        />
      </div>
    </div>
  );
}

/** The product's hero object: a phone, a ready-made mockup, or a framed photo. */
export function ProductHeroVisual({ product, priority }: { product: Product; priority?: boolean }) {
  const { hero } = product;
  if (hero.inPhone) return <Phone src={hero.src} alt={hero.alt} priority={priority} />;
  if (product.kind === "store") {
    return (
      <Image
        className="showcase-photo"
        src={hero.src}
        alt={hero.alt}
        width={hero.width}
        height={hero.height}
        priority={priority}
        quality={90}
        sizes="310px"
      />
    );
  }
  return (
    <Image
      className="mockup-img"
      src={hero.src}
      alt={hero.alt}
      width={hero.width}
      height={hero.height}
      priority={priority}
      quality={90}
      sizes="(min-width: 1024px) 350px, 300px"
    />
  );
}

/** Card visual used in the product stack. */
function CardVisual({ product }: { product: Product }) {
  if (product.kind === "store") {
    return (
      <div className="frame-stack">
        {[product.tiles[0], product.tiles[2], product.hero.src].map((src) => (
          <Image key={src} src={src} alt="" width={640} height={896} quality={90} sizes="250px" />
        ))}
      </div>
    );
  }
  return <ProductHeroVisual product={product} />;
}

export function ProductCard({ product, headingLevel = "h3" }: { product: Product; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="product-card" style={productVars(product)}>
      <div>
        <div className="product-meta">
          <Image className="product-icon" src={product.icon} alt="" width={52} height={52} />
          <div>
            <b>{product.name}</b>
            <span>{product.category}</span>
          </div>
          <span className="status-chip" data-soon={product.status === "Launching soon" ? "" : undefined}>
            {product.status}
          </span>
        </div>
        <Heading className="h2">
          {product.headline[0]}
          <br />
          <span style={{ color: product.accent }}>{product.headline[1]}</span>
        </Heading>
        <p className="lead">{product.summary}</p>
        <div className="product-links">
          <StoreButtons links={product.links} />
          <Link href={`/products/${product.slug}`} className="btn btn-light" style={{ minHeight: 54 }}>
            Learn more <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
      <div className="product-card-visual">
        <CardVisual product={product} />
      </div>
    </article>
  );
}

function MarqueeRow({ tiles, contain, speed }: { tiles: string[]; contain: boolean; speed: string }) {
  // Duplicate so the -50% translate loops seamlessly.
  const loop = [...tiles, ...tiles, ...tiles, ...tiles];
  return (
    <div className="marquee-row">
      <div className="marquee-track" style={{ "--speed": speed } as CSSProperties}>
        {loop.map((src, i) => (
          <div key={`${src}-${i}`} className={`marquee-tile ${contain ? "marquee-tile--contain" : ""}`} aria-hidden="true">
            <Image src={src} alt="" width={352} height={370} quality={90} sizes="176px" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Reference 2: big headline, phone centred over drifting tiles, store CTA. */
export function AppShowcase({
  product,
  heading,
  as = "h2",
  priority,
}: {
  product: Product;
  heading?: string;
  as?: "h1" | "h2";
  priority?: boolean;
}) {
  const Heading = as;
  const half = Math.ceil(product.tiles.length / 2);
  const rowA = product.tiles;
  const rowB = [...product.tiles.slice(half), ...product.tiles.slice(0, half)];
  const contain = product.slug === "bible-champion";
  return (
    <div className="showcase" style={productVars(product)}>
      <Heading className={as === "h1" ? "h1" : "h2"}>
        {heading ?? product.tagline}
      </Heading>
      <div className="showcase-stage">
        <div className="marquee">
          <MarqueeRow tiles={rowA} contain={contain} speed="60s" />
          <MarqueeRow tiles={rowB} contain={contain} speed="75s" />
        </div>
        <ProductHeroVisual product={product} priority={priority} />
      </div>
      <p className="lead">
        <span className="showcase-name">{product.name}.</span> {product.summary}
      </p>
      <StoreButtons links={product.links} center />
    </div>
  );
}
