type EmmanuelLogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

function LogoMark() {
  return (
    <svg
      className="emmanuel-logo-mark"
      viewBox="0 0 54 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="11" height="64" fill="currentColor" />
      <rect x="0" y="0" width="40" height="11" fill="currentColor" />
      <rect x="0" y="26.5" width="30" height="11" fill="currentColor" />
      <rect x="0" y="53" width="40" height="11" fill="currentColor" />
      <rect x="42" y="0" width="12" height="12" className="emmanuel-logo-cyan" />
      <rect x="42" y="18" width="12" height="46" className="emmanuel-logo-cyan" />
    </svg>
  );
}

export default function EmmanuelLogo({
  variant = "header",
  className = "",
}: EmmanuelLogoProps) {
  return (
    <div
      className={`emmanuel-logo emmanuel-logo--${variant} ${className}`.trim()}
    >
      <LogoMark />
      <div className="emmanuel-logo-wordmark">
        <span className="emmanuel-logo-emmanuel">EMMANUEL</span>
        <div className="emmanuel-logo-subline">
          <div className="emmanuel-logo-innovations" aria-hidden="true">
            {"INNOVATIONS".split("").map((letter, index) => (
              <span key={index}>{letter}</span>
            ))}
          </div>
          <span className="emmanuel-logo-rule" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
