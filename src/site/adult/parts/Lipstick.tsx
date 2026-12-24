/** One lipstick, drawn with CSS. `up` (0 to 1) is how far it is turned out of its case. The box decides the size: the case is always as high as 1.5 times its width. */
export function Lipstick({ up, on, tone }: { up: number; on: boolean; tone: string }) {
  return (
    <span className="relative flex h-full flex-col justify-end">
      <span className="relative flex min-h-0 flex-1 items-end justify-center overflow-hidden">
        <span className="h-full w-[62%] transition-transform duration-900 ease-[cubic-bezier(0.22,1.2,0.36,1)] will-change-transform motion-reduce:transition-none" style={{ transform: `translateY(${(1 - up) * 100}%)` }}>
          <span className={`block h-full shadow-[inset_0.5rem_0_0.8rem_rgb(255_255_255/0.4),inset_-0.7rem_0_1rem_rgb(0_0_0/0.35)] transition-[background-color] duration-500 [clip-path:polygon(0_2.2rem,18%_1.1rem,45%_0.25rem,70%_0,90%_0.35rem,100%_1.1rem,100%_100%,0_100%)]`} style={{ backgroundColor: on ? tone : '#6d3550' }} />
        </span>
      </span>
      <span className="mx-auto h-4 w-[78%] rounded-t-sm bg-[linear-gradient(90deg,#9c7560,#ffe9d6_28%,#c79a80_60%,#7a5342)] lg:h-6" />
      <span className="block aspect-[1/1.25] w-full rounded-t-md bg-[linear-gradient(90deg,#0c070d,#4a3a4c_25%,#171018_55%,#050306)] shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]" />
    </span>
  );
}
