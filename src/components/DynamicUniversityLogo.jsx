/**
 * Official Dynamic University Geometric Crest Logo (Vector SVG).
 */
export default function DynamicUniversityLogo({ size = 36, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Dynamic University Crest"
    >
      <path
        d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 L32 4 Z"
        fill="#0B2142"
        stroke="#0B2142"
        strokeWidth="2.5"
      />
      <path
        d="M32 8 L52 14.5 V29.5 C52 42 42.5 50.5 32 55 C21.5 50.5 12 42 12 29.5 V14.5 L32 8 Z"
        fill="none"
        stroke="#5eead4"
        strokeWidth="1.2"
      />
      <path d="M20 24 H31 V42 C27 40 23 40 20 41.5 Z" fill="#ffffff" />
      <path d="M44 24 H33 V42 C37 40 41 40 44 41.5 Z" fill="#ccfbf1" />
      <path d="M25 19 H39 L32 14 Z" fill="#f59e0b" />
      <circle cx="32" cy="46" r="2.2" fill="#f59e0b" />
    </svg>
  );
}
