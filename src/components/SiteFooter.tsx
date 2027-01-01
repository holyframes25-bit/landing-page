import Link from "next/link";
import { CONTACT_EMAIL, WHATSAPP, products } from "@/content/products";
import EmmanuelLogo from "./EmmanuelLogo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-card">
          <div className="footer-grid">
            <div>
              <EmmanuelLogo />
              <p className="text-body" style={{ marginTop: 18, maxWidth: "34ch", fontSize: 15 }}>
                A product company building apps and stores for everyday faith.
              </p>
            </div>
            <div>
              <h4>Products</h4>
              <ul>
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/products/${p.slug}`}>{p.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><Link href="/#technology">Technology</Link></li>
                <li><Link href="/#reviews">Reviews</Link></li>
                <li><Link href="/#contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li><a href={`mailto:${CONTACT_EMAIL}`} style={{ overflowWrap: "anywhere" }}>{CONTACT_EMAIL}</a></li>
                <li><a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">WhatsApp {WHATSAPP.label}</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-base">
            <span>© {new Date().getFullYear()} Emmanuel Innovations. All rights reserved.</span>
            <span>
              Site by{" "}
              <a href="https://infini8tystudio.com/" target="_blank" rel="noopener noreferrer">
                Infini8ty Studio
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
