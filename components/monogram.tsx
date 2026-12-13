/** "SV" set on a copper chip with a DIP notch. Same drawing as the favicon. */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="1" y="1" width="30" height="30" rx="5" className="fill-copper transition-[fill] duration-200 group-hover:fill-[#d9a074]" />
      <circle cx="16" cy="1" r="3.2" className="fill-ink" />
      <g className="fill-none stroke-ink" strokeWidth="3.4">
        <path d="M14.5 9.5H9.6L7.8 11.3V14.2L9.6 16H12.4L14.2 17.8V20.7L12.4 22.5H7" />
        <path d="M18 9V17L21.25 23L24.5 17V9" />
      </g>
    </svg>
  );
}
