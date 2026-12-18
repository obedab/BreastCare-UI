/** An awareness ribbon whose right side becomes a heart. */
export function RibbonHeart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* The heart, starting from the top of the ribbon loop */}
      <path
        d="M25 9.5C28.5 11 31 14 32.5 17.5C35.5 9.5 42.5 6 49 8C57.5 11 58.5 22 51 30.5L36 46"
        stroke="#f472c2"
      />
      {/* The ribbon: a loop with two crossing tails */}
      <path
        d="M11 48L25.5 25.5C30 18 29.5 9 22.5 9C15.5 9 15 18 19.5 25.5L33.5 48"
        stroke="#ec4fae"
      />
    </svg>
  )
}
