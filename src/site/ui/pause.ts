/** Gives the page a moment for scrolling and taps between two pieces of heavy work. */
export const pause = () => new Promise<void>((next) => requestAnimationFrame(() => setTimeout(next)));
