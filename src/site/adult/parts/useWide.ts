import { useSyncExternalStore } from 'react';

const query = '(min-width: 64rem)';
const listen = (change: () => void) => {
  const media = matchMedia(query);
  media.addEventListener('change', change);
  return () => media.removeEventListener('change', change);
};

/** True on computers. */
export const useWide = () => useSyncExternalStore(listen, () => matchMedia(query).matches, () => false);
