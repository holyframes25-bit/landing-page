interface Platform {
  name: string;
  logo: string;
  href: string;
  logoClass?: string;
}

const ecommercePlatforms: Platform[] = [
  { name: "Shopify", logo: "/logos/shopify.svg", href: "https://www.shopify.com" },
  {
    name: "Woo",
    logo: "/logos/woo.png",
    href: "https://woocommerce.com",
    logoClass: "platform-logo platform-logo--woo",
  },
  { name: "BigCommerce", logo: "/logos/bigcommerce.svg", href: "https://www.bigcommerce.com" },
  { name: "WordPress", logo: "/logos/wordpress.svg", href: "https://wordpress.org" },
];

const growthPlatforms: Platform[] = [
  { name: "Meta", logo: "/logos/meta.svg", href: "https://www.meta.com/business" },
  { name: "Google Business Profile", logo: "/logos/google.svg", href: "https://business.google.com" },
];

interface PlatformGroupProps {
  title: string;
  platforms: Platform[];
}

function PlatformGroup({ title, platforms }: PlatformGroupProps) {
  return (
    <div className="platform-group">
      <p className="platform-group-title">{title}</p>
      <div className="platform-group-grid">
        {platforms.map((platform) => (
          <a
            key={platform.name}
            href={platform.href}
            target="_blank"
            rel="noopener noreferrer"
            className="platform-tile"
            aria-label={`${platform.name} (opens in new tab)`}
          >
            <img
              src={platform.logo}
              alt={`${platform.name} logo`}
              className={platform.logoClass ?? "platform-logo"}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

export default function PlatformLogos() {
  return (
    <div className="platform-groups">
      <PlatformGroup
        title="Trusted E-commerce Technologies"
        platforms={ecommercePlatforms}
      />
      <PlatformGroup title="Digital Growth" platforms={growthPlatforms} />
    </div>
  );
}
