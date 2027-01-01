import type { CSSProperties, ReactNode } from "react";

// Every line here is a real, current fact about the products. Keep it that way.
type Line =
  | { kind: "cmd"; text: string }
  | { kind: "head" }
  | { kind: "row"; name: string; platform: string; status: string; soon?: boolean }
  | { kind: "out"; text: ReactNode }
  | { kind: "gap" };

const lines: Line[] = [
  { kind: "cmd", text: "ei status" },
  { kind: "head" },
  { kind: "row", name: "Praisely", platform: "Android, Web", status: "Live" },
  { kind: "row", name: "Bible Champion", platform: "iOS, Android", status: "Soon", soon: true },
  { kind: "row", name: "HolyFrames", platform: "Web store", status: "Live" },
  { kind: "gap" },
  { kind: "cmd", text: "ei stack" },
  { kind: "out", text: "React Native · Next.js · Node.js · Postgres · Shopify" },
  { kind: "gap" },
  { kind: "cmd", text: "ei reviews praisely" },
  { kind: "out", text: <><span className="t-soon">★★★★★</span> 5.0 on Google Play</> },
  { kind: "gap" },
];

// Each line appears a beat after the one before; commands pause longest.
const STEP: Record<Line["kind"], number> = { cmd: 420, head: 260, row: 140, out: 240, gap: 0 };
const delays = lines.reduce<number[]>((acc, l, i) => [...acc, (acc[i - 1] ?? 300) + STEP[l.kind]], []);
const cursorDelay = delays[delays.length - 1] + 300;
const at = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Terminal() {

  return (
    <div className="terminal" role="img" aria-label="Product status: Praisely live on Android and web, The Bible Champion launching soon, HolyFrames live as a web store.">
      <div className="terminal-bar" aria-hidden="true">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span>emmanuel ~ zsh</span>
        <span style={{ width: 44 }} />
      </div>
      <div className="terminal-body" aria-hidden="true">
        {lines.map((l, i) => {
          switch (l.kind) {
            case "cmd":
              return (
                <div key={i} className="t-line" style={at(delays[i])}>
                  <span className="t-prompt">$</span> {l.text}
                </div>
              );
            case "head":
              return (
                <div key={i} className="t-line t-row t-head" style={at(delays[i])}>
                  <span>PRODUCT</span>
                  <span>PLATFORM</span>
                  <span>STATUS</span>
                </div>
              );
            case "row":
              return (
                <div key={i} className="t-line t-row" style={at(delays[i])}>
                  <span>{l.name}</span>
                  <span className="t-dim">{l.platform}</span>
                  <span className={l.soon ? "t-soon" : "t-live"}>● {l.status}</span>
                </div>
              );
            case "out":
              return (
                <div key={i} className="t-line t-dim" style={at(delays[i])}>
                  {l.text}
                </div>
              );
            case "gap":
              return <div key={i} className="t-gap" />;
          }
        })}
        <div className="t-line" style={at(cursorDelay)}>
          <span className="t-prompt">$</span>
          <span className="t-cursor" />
        </div>
      </div>
    </div>
  );
}
