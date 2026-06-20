"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const LOOP_MS = 5000;
const AVG_ORDER = 31;

const STAGES = [
  "Launching your store…",
  "Orders rolling in…",
  "Out for delivery…",
  "Customers coming back…",
];

const STATIC_DISPLAY = { orders: 151, customers: 55, sales: 4700 };

function fmtSales(n: number) {
  return n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${Math.round(n)}`;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="store-growth-stat">
      <div className="store-growth-stat-value">{value}</div>
      <div className="store-growth-stat-label">{label}</div>
    </div>
  );
}

export default function StoreGrowthFooter() {
  const targets = useRef({ ...STATIC_DISPLAY });
  const [display, setDisplay] = useState({ ...STATIC_DISPLAY });
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(false);
  const [reduced, setReduced] = useState(false);

  const sceneRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active || reduced) return;
    let deliveries = 0;
    const id = window.setInterval(() => {
      const t = targets.current;
      const inc = 1 + Math.floor(Math.random() * 2);
      t.orders += inc;
      t.sales += inc * AVG_ORDER + Math.floor(Math.random() * 12);
      deliveries += 1;
      if (deliveries % 2 === 0) t.customers += 1;
      setStage((s) => (s + 1) % STAGES.length);
    }, LOOP_MS);
    return () => window.clearInterval(id);
  }, [active, reduced]);

  useEffect(() => {
    if (!active || reduced) return;
    const tick = () => {
      setDisplay((d) => {
        const t = targets.current;
        const ease = (cur: number, tar: number) => cur + (tar - cur) * 0.1;
        return {
          orders: ease(d.orders, t.orders),
          customers: ease(d.customers, t.customers),
          sales: ease(d.sales, t.sales),
        };
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, reduced]);

  const paused = !active || reduced;

  return (
    <div
      ref={sceneRef}
      className="store-growth-footer"
      style={{ "--sgf-loop-ms": `${LOOP_MS}ms` } as CSSProperties}
    >
      <div
        className="store-growth-scene-wrap"
        aria-label="Animation: stores we build bring in orders, deliveries and customers"
        role="img"
      >
        <svg
          viewBox="0 0 760 220"
          width="100%"
          className="store-growth-svg"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          <ellipse cx="380" cy="178" rx="340" ry="16" fill="rgba(97,153,246,0.06)" />

          <line
            x1="70"
            y1="172"
            x2="700"
            y2="172"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="2"
          />
          <line
            className="sgf-road"
            x1="70"
            y1="172"
            x2="700"
            y2="172"
            stroke="rgba(97,153,246,0.45)"
            strokeWidth="2"
            strokeDasharray="6 14"
            strokeLinecap="round"
            style={{ animationPlayState: paused ? "paused" : "running" }}
          />

          <g className="sgf-store" style={{ animationPlayState: paused ? "paused" : "running" }}>
            <text
              x="118"
              y="40"
              textAnchor="middle"
              fill="#a3a3b3"
              fontSize="11"
              letterSpacing="2"
              fontWeight="700"
            >
              YOUR STORE
            </text>
            <rect
              className="sgf-glow"
              x="62"
              y="58"
              width="112"
              height="106"
              rx="14"
              fill="#6199f6"
              opacity="0.18"
              style={{ filter: "blur(10px)", animationPlayState: paused ? "paused" : "running" }}
            />
            <rect
              x="70"
              y="78"
              width="96"
              height="88"
              rx="10"
              fill="#141a2e"
              stroke="rgba(255,255,255,0.08)"
            />
            <rect x="64" y="62" width="108" height="20" rx="7" fill="#6199f6" />
            <rect x="104" y="118" width="28" height="48" rx="4" fill="#6199f6" opacity="0.9" />
            <rect x="80" y="96" width="20" height="18" rx="3" fill="#7ac1c1" opacity="0.8" />
            <rect x="136" y="96" width="20" height="18" rx="3" fill="#7ac1c1" opacity="0.8" />
          </g>

          <g className="sgf-pkg" style={{ animationPlayState: paused ? "paused" : "running" }}>
            <rect x="182" y="146" width="20" height="20" rx="4" fill="#ffb829" />
            <rect x="184" y="146" width="20" height="3" fill="#d99518" />
          </g>
          <g className="sgf-pkg sgf-pkg2" style={{ animationPlayState: paused ? "paused" : "running" }}>
            <rect x="206" y="150" width="16" height="16" rx="4" fill="#e0a020" />
          </g>

          <g className="sgf-van" style={{ animationPlayState: paused ? "paused" : "running" }}>
            <g transform="translate(238,128)">
              <rect x="0" y="0" width="56" height="34" rx="7" fill="#6199f6" />
              <rect x="56" y="10" width="22" height="24" rx="6" fill="#4f4f80" />
              <rect x="6" y="-12" width="22" height="16" rx="3" fill="#3b345e" />
              <rect x="60" y="14" width="14" height="12" rx="2" fill="#dedfee" opacity="0.6" />
              <circle cx="18" cy="38" r="7" fill="#0a0a13" stroke="#39415a" strokeWidth="3" />
              <circle cx="62" cy="38" r="7" fill="#0a0a13" stroke="#39415a" strokeWidth="3" />
            </g>
          </g>

          <g>
            <text
              x="640"
              y="40"
              textAnchor="middle"
              fill="#a3a3b3"
              fontSize="11"
              letterSpacing="2"
              fontWeight="700"
            >
              HAPPY CUSTOMER
            </text>
            <circle cx="640" cy="120" r="13" fill="#7ac1c1" />
            <rect x="624" y="136" width="32" height="30" rx="13" fill="#5bc3c2" />
            <g className="sgf-react" style={{ animationPlayState: paused ? "paused" : "running" }}>
              <path
                d="M640 86 c-4-9-18-7-18 3 c0 7 11 13 18 18 c7-5 18-11 18-18 c0-10-14-12-18-3 z"
                fill="#3ecf8e"
              />
            </g>
          </g>
        </svg>

        <div className="store-growth-caption">
          {reduced ? "Stores we build turn clicks into customers." : STAGES[stage]}
        </div>
      </div>

      <div className="store-growth-aside">
        <div className="store-growth-headline">
          We build it <span className="store-growth-headline-accent">— you grow</span>
        </div>
        <div className="store-growth-subline">Real growth from a store that just works.</div>

        <div className="store-growth-stats">
          <Stat label="ORDERS" value={Math.round(display.orders).toLocaleString()} />
          <Stat label="CUSTOMERS" value={Math.round(display.customers).toLocaleString()} />
          <Stat label="SALES" value={fmtSales(display.sales)} />
        </div>
      </div>
    </div>
  );
}
