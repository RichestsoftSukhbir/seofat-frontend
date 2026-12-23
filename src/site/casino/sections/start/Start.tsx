import type { ComponentType } from 'react';
import type { Of, Scene } from '../../types';
import { CardsScene } from './CardsScene';
import { ChainScene } from './ChainScene';
import { DiceScene } from './DiceScene';
import { FanScene } from './FanScene';
import { HouseScene } from './HouseScene';
import { LettersScene } from './LettersScene';
import { NamesScene } from './NamesScene';
import { Reading } from './Reading';
import { SeatsScene } from './SeatsScene';
import { SuitScene } from './SuitScene';
import { WheelScene } from './WheelScene';

/** What a scene gets: the headline, the first text, the button and what it shows. */
export type SceneProps = Pick<Of<'start'>, 'title' | 'action' | 'image'> & { text: string; words: string[] };

const scenes: Record<Scene, ComponentType<SceneProps>> = {
  wheel: WheelScene,
  chain: ChainScene,
  suit: SuitScene,
  dice: DiceScene,
  house: HouseScene,
  fan: FanScene,
  names: NamesScene,
  seats: SeatsScene,
  letters: LettersScene,
  cards: CardsScene,
};

/** Opening: one full screen with a scene of its own, then the rest of the introduction. */
export function Start({ scene, title, texts, action, words = [], image }: Of<'start'>) {
  const Scene = scenes[scene];
  const [text, ...rest] = texts;
  return (
    <section className="bg-ink text-white">
      <Scene title={title} text={text} action={action} words={words} image={image} />
      {rest.length > 0 && <Reading texts={rest} />}
    </section>
  );
}
