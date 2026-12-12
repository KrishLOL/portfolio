/** "SV" drawn as two copper traces ending in vias. Same drawing as the favicon. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.25" className="fill-ink stroke-[#2f2f35] transition-colors group-hover:stroke-copper/60" strokeWidth="1.5" />
      <g className="fill-none stroke-copper" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 8.5H9.5L7.5 10.5V13.5L9.5 15.5H12L14 17.5V21L12 23H7" />
        <path d="M18 8.5V16.5L21.5 23L25 16.5V8.5" />
      </g>
      <g className="fill-ink stroke-copper" strokeWidth="1.6">
        <circle cx="14" cy="8.5" r="1.9" />
        <circle cx="7" cy="23" r="1.9" />
        <circle cx="18" cy="8.5" r="1.9" />
        <circle cx="25" cy="8.5" r="1.9" />
      </g>
    </svg>
  );
}
