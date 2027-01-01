import type { Metadata } from "next";
import { products } from "@/content/products";
import { ProductCard } from "@/components/ProductVisuals";
import { ContactBand, Reviews } from "@/components/Sections";
import RevealOnScroll from "@/components/RevealOnScroll";

export const metadata: Metadata = {
  title: "Our products",
  description:
    "Praisely, The Bible Champion and HolyFrames: apps and a store built and run by Emmanuel Innovations.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="label">Our products</p>
          <h1 className="h1">
            Get the app.
            <br />
            <span className="dim">Keep faith close.</span>
          </h1>
          <p className="lead">
            Two apps and a store, each built for one simple job: helping people sing, read and live
            God&apos;s Word every day.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="container">
          <div className="product-stack">
            {products.map((p) => (
              <RevealOnScroll key={p.slug}>
                <ProductCard product={p} headingLevel="h2" />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <Reviews />
      <ContactBand />
    </>
  );
}
