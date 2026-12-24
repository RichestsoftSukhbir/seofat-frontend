/** What you see when you look through a camera: the corners of the picture and the square that looks for the focus. */
export function Finder() {
  const corner = 'absolute size-10 border-white/85 lg:size-16';
  return (
    <div aria-hidden className="pointer-events-none absolute inset-4 top-22 lg:inset-10 lg:top-26">
      <i className={`${corner} top-0 left-0 border-t-2 border-l-2`} />
      <i className={`${corner} top-0 right-0 border-t-2 border-r-2`} />
      <i className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <i className={`${corner} right-0 bottom-0 border-r-2 border-b-2`} />
      <i className="absolute top-[18%] left-1/2 size-28 -translate-x-1/2 border-2 border-lime motion-safe:animate-[find-focus_3.5s_ease-in-out_infinite] lg:top-[34%] lg:left-[68%] lg:size-44" />
      <i className="absolute top-3 right-4 size-3.5 rounded-full bg-[#ff2d3f] motion-safe:animate-pulse lg:top-5 lg:right-6 lg:size-5" />
    </div>
  );
}
