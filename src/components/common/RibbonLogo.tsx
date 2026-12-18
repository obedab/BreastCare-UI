/** The pink awareness ribbon, drawn as two crossing bands. */
export function RibbonLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 58" className={className} aria-hidden="true">
      <path
        d="M11 22C7 12 12 1 23 1s16 11 12 21l-6 10-6-9 4-7c2-4 0-8-4-8s-6 4-4 8l26 34-8 1-1 7-25-36Z"
        fill="#ec4fae"
      />
      <path
        d="M35 22C39 12 34 1 23 1c-5 0-9 2-11 6 4-2 8-2 11-2 5 1 6 7 4 11L1 50l8 1 1 7 25-36Z"
        fill="#fb86d3"
      />
    </svg>
  );
}
