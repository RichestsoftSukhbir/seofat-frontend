/** The dice has six sides, the list is longer. This file knows how the dice stands for every industry, and which photo is on which side. */

/** How the cube stands when side 1 to 6 faces the visitor: down, across, up, across, sideways. */
const TURNS = [
  { x: 0, y: 0 },
  { x: -90, y: 0 },
  { x: 0, y: -90 },
  { x: 90, y: -90 },
  { x: 0, y: -180 },
  { x: 0, y: -270 },
];

/** Which way each photo looks when the cube is not turned: [right, down, towards the visitor]. */
const LOOKS = [
  [0, 0, 1],
  [0, -1, 0],
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, -1],
  [-1, 0, 0],
];

export const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** How the cube stands for a place in the endless row. 2.5: halfway from the third to the fourth. */
export const stand = (place: number) => {
  const step = Math.floor(place);
  const part = place - step;
  const side = (index: number) => {
    const { x, y } = TURNS[wrap(index, TURNS.length)];
    return { x, y: y - 360 * Math.floor(index / TURNS.length) };
  };
  const [from, to] = [side(step), side(step + 1)];
  return { rotationX: from.x + (to.x - from.x) * part, rotationY: from.y + (to.y - from.y) * part };
};

const turn = (a: number, b: number, degrees: number) => {
  const [sin, cos] = [Math.sin((degrees * Math.PI) / 180), Math.cos((degrees * Math.PI) / 180)];
  return [a * cos - b * sin, a * sin + b * cos];
};

/** How much a side faces the visitor: 1 fully, 0 seen from the edge, below 0 turned away. */
export const facing = (index: number, [turnY, turnX, leanX, leanY]: number[]) => {
  let [right, down, front] = LOOKS[index];
  [front, right] = turn(front, right, turnY);
  [down, front] = turn(down, front, turnX);
  [down, front] = turn(down, front, leanX);
  [front, right] = turn(front, right, leanY);
  return front;
};

/** The photo a side needs next: the one of the closest place where this side is in front. */
export const photoFor = (side: number, place: number, photos: number) => wrap(side + 6 * Math.round((place - side) / 6), photos);
