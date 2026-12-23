import type { CSSProperties } from 'react';

/**
 * A number like "+184%" whose digits roll to the new value, like the counter of an old gas pump (.roll in styles.css).
 * `on={false}` keeps all digits at 0 until the number is on screen.
 */
export function RollingNumber({ value, on = true }: { value: string; on?: boolean }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden className="flex">
        {[...value].map((sign, index) => {
          // Counted from the right, so the last digit stays the last digit when a number gets longer.
          const place = value.length - index;
          return /\d/.test(sign) ? (
            <span key={place} className="roll">
              <span style={{ '--digit': on ? sign : 0, '--place': index } as CSSProperties} />
            </span>
          ) : (
            <span key={place}>{sign}</span>
          );
        })}
      </span>
    </>
  );
}
