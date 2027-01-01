import type { StoreLink } from "@/content/products";

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#34A853" d="M3.6 2.2 13.4 12l-9.8 9.8c-.4-.2-.6-.7-.6-1.2V3.4c0-.5.2-1 .6-1.2Z" />
    <path fill="#FBBC04" d="m16.7 15.3-3.3-3.3 3.3-3.3 3.8 2.2c1 .6 1 1.6 0 2.2l-3.8 2.2Z" />
    <path fill="#EA4335" d="M16.7 15.3 13.4 12l-9.8 9.8c.4.3 1 .3 1.6 0l11.5-6.5Z" />
    <path fill="#4285F4" d="M16.7 8.7 5.2 2.2c-.6-.3-1.2-.3-1.6 0L13.4 12l3.3-3.3Z" />
  </svg>
);

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
    <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.2.1 2.4-.6 3.1-1.5Z" />
  </svg>
);

export default function StoreButtons({ links, center }: { links: StoreLink[]; center?: boolean }) {
  return (
    <div className={`store-row ${center ? "store-row--center" : ""}`}>
      {links.map((link) => {
        switch (link.kind) {
          case "google-play":
            return (
              <a key={link.kind} className="store-badge" href={link.href} target="_blank" rel="noopener noreferrer">
                <PlayIcon />
                <span>
                  <small>GET IT ON</small>
                  <strong>Google Play</strong>
                </span>
              </a>
            );
          case "app-store":
            return (
              <a key={link.kind} className="store-badge" href={link.href} target="_blank" rel="noopener noreferrer">
                <AppleIcon />
                <span>
                  <small>Download on the</small>
                  <strong>App Store</strong>
                </span>
              </a>
            );
          case "app-store-soon":
            return (
              <span key={link.kind} className="store-badge store-badge--soon" aria-label="App Store, coming soon">
                <AppleIcon />
                <span>
                  <small>Coming soon on the</small>
                  <strong>App Store</strong>
                </span>
              </span>
            );
          case "waitlist":
            return (
              <a key={link.kind} className="btn btn-dark" href={link.href} target="_blank" rel="noopener noreferrer" style={{ minHeight: 56, paddingInline: 26 }}>
                Join the waitlist <span className="btn-arrow">↗</span>
              </a>
            );
          case "shop":
            return (
              <a key={link.kind} className="btn btn-dark" href={link.href} target="_blank" rel="noopener noreferrer" style={{ minHeight: 56, paddingInline: 26 }}>
                {link.label} <span className="btn-arrow">↗</span>
              </a>
            );
        }
      })}
    </div>
  );
}
