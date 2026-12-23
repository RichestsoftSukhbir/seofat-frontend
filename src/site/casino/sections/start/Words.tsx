import { Button } from '@/site/ui/Button';
import { RevealHeadline } from '@/site/ui/RevealHeadline';
import type { Of } from '../../types';

type Props = Pick<Of<'start'>, 'title' | 'action'> & { text: string; /** On a light background. */ light?: boolean; center?: boolean; headline?: string; className?: string };

/** Headline, first text and button of an opening. */
export function Words({ title, text, action, light, center, headline = 'lg:text-[min(5.4vw,12svh)]', className = '' }: Props) {
  return (
    <div className={`relative z-10 flex flex-col ${center ? 'items-center text-center' : 'items-start'} ${className}`}>
      <RevealHeadline as="h1" size="title" lines={title} accent={light ? 'text-suit' : 'text-lime'} className={`max-md:text-balance max-md:[&_.block]:inline max-md:text-[clamp(2.5rem,11.8vw,4.2rem)] ${headline}`} />
      <p className={`mt-5 max-w-[62ch] lg:mt-[3svh] ${light ? 'text-ink' : 'text-white/90'}`}>{text}</p>
      <Button href={action.href} tone={light ? 'ink' : 'lime'} className="mt-7 lg:mt-[3.5svh]">
        {action.label}
      </Button>
    </div>
  );
}
