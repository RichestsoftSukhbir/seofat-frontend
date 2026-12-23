/** The back of our playing cards. Fills its box. */
export function CardBack({ className = '' }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`grid size-full place-items-center rounded-2xl border-[0.45rem] border-cream bg-ink bg-[repeating-linear-gradient(45deg,rgb(183_255_60/0.16)_0_1px,transparent_1px_0.8rem),repeating-linear-gradient(-45deg,rgb(183_255_60/0.16)_0_1px,transparent_1px_0.8rem)] shadow-[0_0.8rem_2rem_rgb(0_0_0/0.45)] ${className}`}
    >
      <img src="/assets/images/seo-fat.svg" alt="" className="w-[78%] rounded-lg bg-ink p-2" />
    </div>
  );
}
