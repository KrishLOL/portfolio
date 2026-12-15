/**
 * The SV mark: initials set inside an AND gate, two inputs in, one output out.
 * On hover a signal runs in along the inputs and the output via lights.
 */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 -4 40 40" aria-hidden="true" className={`logo-mark ${className}`}>
      <defs>
        <linearGradient id="sv-gate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6ad7a" />
          <stop offset="1" stopColor="#b9763f" />
        </linearGradient>
      </defs>
      <g className="stroke-copper" strokeWidth="2.6" strokeLinecap="round">
        <path d="M2 10.5H8M2 21.5H8M32 16H37" />
      </g>
      <g className="logo-signal stroke-[#ffe2c4]" strokeWidth="2.6" strokeLinecap="round" fill="none">
        <path d="M2 10.5H8" pathLength={10} />
        <path d="M2 21.5H8" pathLength={10} />
        <path d="M32 16H35" pathLength={10} className="logo-signal-out" />
      </g>
      <path d="M7 3.5H19.5A12.5 12.5 0 0 1 19.5 28.5H7Z" fill="url(#sv-gate)" />
      <g fill="none" className="stroke-ink" strokeWidth="2.7">
        <path d="M17.2 9.8H12.4L10.7 11.5V14.4L12.4 16.1H15.4L17.1 17.8V20.6L15.4 22.3H10.4" />
        <path d="M19.6 9.6V16.2L22.5 22.4L25.4 16.2V9.6" />
      </g>
      <circle cx="37.2" cy="16" r="2.4" className="logo-via fill-ink stroke-copper" strokeWidth="1.8" />
    </svg>
  );
}
