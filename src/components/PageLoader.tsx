"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const duration = prefersReducedMotion ? 300 : 1400;

    const exitTimer = window.setTimeout(() => setExiting(true), duration);
    const hideTimer = window.setTimeout(() => setVisible(false), duration + 600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-deep transition-opacity duration-500 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="text-center">
        <p className="text-bone text-xs font-semibold uppercase tracking-[0.25em] mb-5">
          Loading
        </p>
        <div className="flex items-center justify-center gap-3">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="loader-dot h-2 w-2 rounded-full bg-sky-400"
              style={{ animationDelay: `${dot * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
