// Inline SVG vector illustrations — themed to the safety palette.
// Use as decorative accents next to copy. All take a className.

export function ShieldGuard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="sg-a" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="var(--risk-low)" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path d="M100 18 L168 44 V104 C168 144 138 172 100 184 C62 172 32 144 32 104 V44 Z" fill="url(#sg-a)" opacity="0.92"/>
      <path d="M100 30 L156 52 V104 C156 138 132 161 100 171 C68 161 44 138 44 104 V52 Z" fill="white" opacity="0.18"/>
      <path d="M72 102 L92 122 L132 80" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="100" cy="100" r="78" stroke="white" strokeOpacity="0.18" strokeDasharray="2 6" />
    </svg>
  );
}

export function RouteCompass({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="100" cy="100" r="80" fill="var(--surface-2)" stroke="var(--border)" />
      <path d="M40 140 C80 90 120 150 160 60" stroke="var(--risk-low)" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 9" />
      <path d="M40 140 C90 130 110 80 160 60" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="140" r="9" fill="var(--primary)" />
      <circle cx="160" cy="60" r="9" fill="var(--risk-low)" />
      <circle cx="160" cy="60" r="16" stroke="var(--risk-low)" strokeOpacity="0.4" />
    </svg>
  );
}

export function CommunityHands({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="60" cy="80" r="22" fill="var(--risk-low)" opacity="0.85" />
      <circle cx="100" cy="60" r="22" fill="var(--primary)" opacity="0.9" />
      <circle cx="140" cy="80" r="22" fill="var(--risk-mid)" opacity="0.85" />
      <path d="M30 150 C50 120 80 120 100 140 C120 120 150 120 170 150 L170 175 L30 175 Z" fill="var(--primary)" opacity="0.85"/>
      <path d="M40 158 C60 140 85 140 100 152 C115 140 140 140 160 158" stroke="white" strokeOpacity="0.5" strokeWidth="3" />
    </svg>
  );
}

export function SosBeacon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <circle cx="100" cy="100" r="86" fill="var(--destructive)" opacity="0.12">
        <animate attributeName="r" values="70;90;70" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.2;0.05;0.2" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="100" r="56" fill="var(--destructive)" opacity="0.2" />
      <circle cx="100" cy="100" r="34" fill="var(--destructive)" />
      <text x="100" y="107" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="800" fontSize="22" fill="white">SOS</text>
    </svg>
  );
}