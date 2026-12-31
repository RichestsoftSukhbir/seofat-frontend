const flare = (path: string) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 27' preserveAspectRatio='none'%3E%3Cpath d='${path}'/%3E%3C/svg%3E")`;
const flareSize = 'calc(var(--point) + 0.5px) calc(var(--point) * 0.844)';
/** Wide where the neck leaves a point, narrow in the middle, wide again at the next point. */
const neck = [
  `${flare('M4.2 10.8C10 16.6 11.6 21 11.6 27h8.8c0-6 1.6-10.4 7.4-16.2z')} top / ${flareSize} no-repeat`,
  `${flare('M4.2 16.2C10 10.4 11.6 6 11.6 0h8.8c0 6 1.6 10.4 7.4 16.2z')} bottom / ${flareSize} no-repeat`,
  'linear-gradient(#000 0 0) center / calc(var(--point) * 0.275) calc(100% - var(--point) * 1.67) no-repeat',
].join(', ');

const flow = 'duration-900 ease-[cubic-bezier(0.6,0,0.25,1)] motion-reduce:duration-0';

/**
 * A numbered point of a list: a circle that joins the next one like water.
 * `reached`: how many points are reached. When the next one is reached too, a drop runs down, pulls a neck behind it and melts into it.
 * Only the newest step moves: with fast scrolling the ones before it are finished at once.
 * The list item must be `relative isolate` and set `--point` (size of a point) and `--gap` (space to the next item).
 */
export function DropPoint({ number, reached, last }: { number: number; reached: number; last: boolean }) {
  const on = reached >= number;
  const next = reached > number;
  const run = reached <= number + 1 ? flow : 'duration-0';
  const newest = reached === number;
  return (
    <span aria-hidden>
      {!last && (
        <>
          <span style={{ mask: neck }} className="absolute top-[calc(var(--point)/2)] left-0 -z-10 h-[calc(100%+var(--gap))] w-(--point)">
            <span className={`absolute inset-0 origin-top bg-lime transition-[scale] ${run} ${next ? '' : 'scale-y-0'}`} />
          </span>
          <span
            className={`absolute left-[calc(var(--point)*0.25)] -z-10 h-[calc(var(--point)*0.7)] w-[calc(var(--point)*0.5)] rounded-[50%] bg-lime transition-[top] ${run} ${next ? 'top-[calc(100%+var(--gap)+var(--point)*0.15)]' : `top-[calc(var(--point)*0.15)] ${on ? '' : 'invisible'}`}`}
          />
        </>
      )}
      <span
        className={`grid size-(--point) place-items-center rounded-full text-[calc(var(--point)*0.44)] leading-none font-bold tabular-nums transition-colors duration-300 ${on ? `bg-lime text-ink ${newest ? 'motion-safe:animate-[splash_0.6s_0.65s_ease-out]' : ''} ${newest && number > 1 ? 'delay-600 motion-reduce:delay-0' : ''}` : 'bg-[#2c3342] text-white'}`}
      >
        {number}
      </span>
    </span>
  );
}
