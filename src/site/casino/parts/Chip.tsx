/** The SEO FAT chip seen from above. Size and place come from the class. */
export function Chip({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="50" fill="#93cc22" />
      <circle cx="50" cy="50" r="48.5" fill="var(--color-lime)" />
      {/* Eight dark fields on the edge */}
      <circle cx="50" cy="50" r="43" fill="none" stroke="var(--color-ink)" strokeWidth="11" strokeDasharray="12.9 20.87" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" strokeDasharray="3 2.34" />
      <circle cx="50" cy="50" r="29.5" fill="var(--color-ink)" />
      <g fill="var(--color-lime)" className="font-display" fontSize="22" textAnchor="middle">
        <text x="50" y="48.5">SEO</text>
        <text x="50" y="70.5">FAT</text>
      </g>
    </svg>
  );
}
