// Hand-drawn-style ink illustrations as inline SVG (no image requests)

export function Enso({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <path
        d="M152 46c-22-22-62-26-90-6-30 22-38 66-16 98 22 30 70 38 100 14 24-19 30-52 18-78"
        fill="none"
        stroke="currentColor"
        strokeWidth="14"
        strokeLinecap="round"
        strokeDasharray="520 60"
        opacity="0.9"
      />
      <path d="M164 74c4 10 6 20 4 30" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function Mountains({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 260" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 260V170l90-40 70 30 110-90 90 70 60-30 120 80 110-110 120 90 80-40 110 60 100-50 140 70v120z"
        fill="currentColor"
        opacity="0.35"
      />
      <path d="M0 260V210l140-50 110 40 150-70 130 60 170-80 150 70 120-30 230 60v100z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function Torii({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <path d="M4 14c30 6 82 6 112 0l-4 10c-30 5-74 5-104 0z" fill="currentColor" />
      <rect x="14" y="32" width="92" height="7" fill="currentColor" />
      <rect x="26" y="22" width="8" height="78" fill="currentColor" />
      <rect x="86" y="22" width="8" height="78" fill="currentColor" />
      <rect x="56" y="24" width="8" height="10" fill="currentColor" />
    </svg>
  );
}

export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 40" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path
        d="M0 30c25 0 25-20 50-20s25 20 50 20 25-20 50-20 25 20 50 20 25-20 50-20 25 20 50 20 25-20 50-20 25 20 50 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}
