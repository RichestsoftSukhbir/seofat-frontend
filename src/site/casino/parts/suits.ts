/** The four suits as drawings in a square of 24 by 24. Used on the page and on the 3D chips. */
export const suits = {
  spade: 'M12 2C9 6.2 3 9.3 3 14a4.6 4.6 0 0 0 7.9 3.2C10.7 19.3 9.9 20.9 8.3 22h7.4c-1.6-1.1-2.4-2.7-2.6-4.8A4.6 4.6 0 0 0 21 14c0-4.7-6-7.8-9-12Z',
  heart: 'M12 21.5C8.5 17.8 2.5 13.5 2.5 8.3A5.2 5.2 0 0 1 12 5.5a5.2 5.2 0 0 1 9.5 2.8c0 5.2-6 9.5-9.5 13.2Z',
  club: 'M12 2a4.7 4.7 0 0 0-4.3 6.6A4.7 4.7 0 1 0 10.9 16c-.2 2.7-1 4.7-2.7 6h7.6c-1.7-1.3-2.5-3.3-2.7-6a4.7 4.7 0 1 0 3.2-7.4A4.7 4.7 0 0 0 12 2Z',
  diamond: 'M12 1.5C14 5.5 17 9 20.5 12 17 15 14 18.5 12 22.5 10 18.5 7 15 3.5 12 7 9 10 5.5 12 1.5Z',
};

export type SuitName = keyof typeof suits;
export const suitNames = Object.keys(suits) as SuitName[];
export const isRed = (suit: SuitName) => suit === 'heart' || suit === 'diamond';
