import { Rich } from '@/site/ui/Rich';

/** A point written as "Name: what it means" has its name in bold. */
export function Point({ text }: { text: string }) {
  const [, name, rest] = text.match(/^([^:.]{2,60}:)\s(.+)$/) ?? [];
  if (!name) return <Rich text={text} />;
  return (
    <>
      <strong className="font-bold">{name}</strong> <Rich text={rest} />
    </>
  );
}
