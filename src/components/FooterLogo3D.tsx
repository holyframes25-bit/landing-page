"use client";

import { motion, useReducedMotion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import EmmanuelLogo from "@/components/EmmanuelLogo";

export default function FooterLogo3D() {
  const reduceMotion = useReducedMotion();

  const logo = (
    <div className="footer-logo-3d-inner">
      <EmmanuelLogo variant="footer" />
    </div>
  );

  if (reduceMotion) {
    return (
      <a href="#" className="site-logo footer-logo-3d" aria-label="Emmanuel Innovations home">
        {logo}
      </a>
    );
  }

  return (
    <motion.a
      href="#"
      className="site-logo footer-logo-3d"
      aria-label="Emmanuel Innovations home"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <Tilt
        className="footer-logo-tilt"
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        tiltReverse
        scale={1.03}
        transitionSpeed={450}
        glareEnable={false}
      >
        {logo}
      </Tilt>
    </motion.a>
  );
}
