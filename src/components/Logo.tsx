export function Mark({ className = 'h-7 w-7' }: { className?: string }) {
  // A flask whose liquid is a rising bar chart: learning by experiment.
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#14161A" />
      <path d="M12.5 7h7M14 7v6.2L8.6 22.4A2.4 2.4 0 0 0 10.7 26h10.6a2.4 2.4 0 0 0 2.1-3.6L18 13.2V7" fill="none" stroke="#F7F7F3" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.2 21.5h2.3v2.8h-2.3zM14.9 19.5h2.3v4.8h-2.3zM18.6 17.6h2.2v6.7h-2.2z" fill="#1FA673" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2">
      <Mark />
      <span className="text-[21px] font-semibold lowercase tracking-[-0.04em]">prodlab</span>
    </span>
  );
}
