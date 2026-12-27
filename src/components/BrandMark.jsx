export function BrandMark({ className = 'w-7 h-7', showWordmark = true, wordmark = 'NyayaPath' }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        className={`${className} text-ink`}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Advocate coat shoulders & torso */}
        <path
          d="M11.5 6.5L6.5 9.2 4.5 22.5h4.2l1-7.2v11.2h12.6V15.3l1 7.2h4.2L25.5 9.2l-5-2.7"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tailored V-lapels */}
        <path
          d="M11.5 6.5L16 14.5l4.5-8"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Collar yoke */}
        <path
          d="M11.5 6.5C13 5.2 19 5.2 20.5 6.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Iconic twin advocate bands */}
        <path
          d="M15.1 10.6v4.7l-1.5 3.1"
          stroke="var(--color-pink)"
          strokeWidth="1.95"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.9 10.6v4.7l1.5 3.1"
          stroke="var(--color-pink)"
          strokeWidth="1.95"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle coat closure dots */}
        <circle cx="16" cy="21.2" r="0.9" fill="currentColor" opacity="0.7" />
        <circle cx="16" cy="24" r="0.9" fill="currentColor" opacity="0.55" />
      </svg>
      {showWordmark && (
        <span className="font-serif text-[1.28rem] font-medium tracking-[-0.02em] text-ink leading-none">
          {wordmark}
        </span>
      )}
    </span>
  )
}
