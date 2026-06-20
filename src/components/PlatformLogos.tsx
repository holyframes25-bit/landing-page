"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import Tilt from "react-parallax-tilt";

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

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

interface PlatformLogoCardProps {
  platform: Platform;
  index: number;
}

function PlatformLogoCard({ platform, index }: PlatformLogoCardProps) {
  const reduceMotion = useReducedMotion();

  const link = (
    <a
      href={platform.href}
      target="_blank"
      rel="noopener noreferrer"
      className="platform-tile"
      aria-label={`${platform.name} (opens in new tab)`}
    >
      <span className="platform-tile-logo">
        <img
          src={platform.logo}
          alt={`${platform.name} logo`}
          className={platform.logoClass ?? "platform-logo"}
          draggable={false}
        />
      </span>
    </a>
  );

  const floatProps = reduceMotion
    ? {}
    : {
        animate: { y: [0, -7, 0] },
        transition: {
          duration: 4.2 + (index % 3) * 0.4,
          repeat: Infinity,
          ease: "easeInOut" as const,
          delay: index * 0.18,
        },
      };

  const inner = reduceMotion ? (
    link
  ) : (
    <Tilt
      className="platform-tilt"
      tiltMaxAngleX={8}
      tiltMaxAngleY={8}
      tiltReverse
      scale={1.03}
      transitionSpeed={450}
      glareEnable={false}
    >
      {link}
    </Tilt>
  );

  return (
    <motion.div className="platform-tile-outer" variants={cardVariants}>
      <motion.div className="platform-tile-float" {...floatProps}>
        {inner}
      </motion.div>
    </motion.div>
  );
}

interface PlatformGroupProps {
  title: string;
  platforms: Platform[];
  startIndex?: number;
}

function PlatformGroup({ title, platforms, startIndex = 0 }: PlatformGroupProps) {
  return (
    <div className="platform-group">
      <p className="platform-group-title">{title}</p>
      <motion.div
        className="platform-group-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.08 },
          },
        }}
      >
        {platforms.map((platform, index) => (
          <PlatformLogoCard
            key={platform.name}
            platform={platform}
            index={startIndex + index}
          />
        ))}
      </motion.div>
    </div>
  );
}

export default function PlatformLogos() {
  return (
    <div className="platform-groups">
      <PlatformGroup
        title="Trusted E-commerce Technologies"
        platforms={ecommercePlatforms}
        startIndex={0}
      />
      <PlatformGroup
        title="Digital Growth"
        platforms={growthPlatforms}
        startIndex={ecommercePlatforms.length}
      />
    </div>
  );
}
