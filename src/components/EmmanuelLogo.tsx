export function LogoMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 54 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="0" y="0" width="11" height="64" fill="currentColor" />
      <rect x="0" y="0" width="40" height="11" fill="currentColor" />
      <rect x="0" y="26.5" width="30" height="11" fill="currentColor" />
      <rect x="0" y="53" width="40" height="11" fill="currentColor" />
      <rect x="42" y="0" width="12" height="12" className="cyan" />
      <rect x="42" y="18" width="12" height="46" className="cyan" />
    </svg>
  );
}

export default function EmmanuelLogo() {
  return (
    <span className="ei-logo">
      <LogoMark />
      <span className="ei-logo-word">
        <b>EMMANUEL</b>
        <span>INNOVATIONS</span>
      </span>
    </span>
  );
}
