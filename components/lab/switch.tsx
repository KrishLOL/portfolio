"use client";

/** A small slide switch. Uses role="switch" so screen readers announce on/off. */
export function Switch({
  label,
  sub,
  checked,
  onChange,
}: {
  label: string;
  sub?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="group flex w-full items-center justify-between gap-4 rounded-[3px] border border-line bg-ink px-3 py-2.5 text-left hover:border-[#3a3a41]"
    >
      <span>
        <span className="block font-mono text-xs text-fg">{label}</span>
        {sub ? <span className="block font-mono text-xs text-faint">{sub}</span> : null}
      </span>
      <span
        aria-hidden="true"
        className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
          checked ? "border-copper bg-copper/25" : "border-line bg-panel"
        }`}
      >
        <span
          className={`absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full transition-all duration-200 ${
            checked ? "left-[1.15rem] bg-copper" : "left-1 bg-faint"
          }`}
        />
      </span>
    </button>
  );
}
