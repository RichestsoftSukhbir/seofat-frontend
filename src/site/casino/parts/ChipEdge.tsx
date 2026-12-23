const edges = [
  { base: '#c4102b', spot: '#f6f0e2' },
  { base: '#f6f0e2', spot: '#c4102b' },
  { base: '#2b3a58', spot: '#f6f0e2' },
];

/** The edge of one chip, seen from the side. Several of them make a stack. A negative kind is the lime chip. */
export function ChipEdge({ kind }: { kind: number }) {
  const { base, spot } = kind < 0 ? { base: '#b8fb3c', spot: '#151923' } : edges[kind % 3];
  return (
    <span
      data-edge
      style={{ backgroundImage: `linear-gradient(90deg, rgb(0 0 0 / 0.5), transparent 25%, rgb(255 255 255 / 0.18) 45%, transparent 65%, rgb(0 0 0 / 0.5)), repeating-linear-gradient(90deg, ${spot} 0 9%, ${base} 9% 24%)` }}
      className="block h-2 w-full rounded-[0.2rem] shadow-[inset_0_-1px_0_rgb(0_0_0/0.4)] lg:h-3.5"
    />
  );
}
