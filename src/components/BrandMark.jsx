export function BrandMark({ className = 'w-7 h-7', showWordmark = true, wordmark = 'NyayaPath' }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        className={className}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M7.5 26V8.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2V26"
          stroke="var(--color-ink)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5 26h22"
          stroke="var(--color-ink)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M12 26c0-5.2 2.2-8.8 7-12.5"
          stroke="var(--color-pink)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M16.5 13l2.9.3-.7 2.8"
          stroke="var(--color-pink)"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 26c0-2.6 1-4.8 3.2-6.8"
          stroke="var(--color-accent)"
          strokeWidth="1.7"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      {showWordmark && (
        <span className="font-serif text-[1.28rem] font-medium tracking-[-0.02em] text-ink leading-none">
          {wordmark}
        </span>
      )}
    </span>
  )
}
