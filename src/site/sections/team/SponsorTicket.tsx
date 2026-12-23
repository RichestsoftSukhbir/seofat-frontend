import { team } from '@/site/content/team';
import { Icon } from '@/site/ui/Icon';

/** The event we sponsor, as a ticket with a lime stub. The two notches show the page color behind it. */
export function SponsorTicket({ className = '' }: { className?: string }) {
  const { label, name, text, logo, href } = team.sponsor;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className={`group/ticket relative flex w-full max-w-[26rem] items-stretch overflow-hidden rounded-2xl transition-transform duration-500 ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:-rotate-1 ${className}`}
    >
      <span className="flex flex-1 flex-col justify-center gap-2.5 bg-[#2a3246] px-5 py-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} alt={name} width={560} height={200} loading="lazy" decoding="async" className="h-auto w-36" />
        <span className="text-sm text-white/80">{text}</span>
      </span>
      <span className="relative flex w-28 shrink-0 flex-col justify-between border-l-2 border-dashed border-ink bg-lime p-3.5 text-ink">
        <span className="font-display text-[1.45rem] leading-[1.02] uppercase">{label}</span>
        <Icon name="arrow-up-right-01" className="size-5 self-end transition-transform duration-300 group-hover/ticket:rotate-45" />
        <span aria-hidden className="absolute -top-2.5 -left-[11px] size-5 rounded-full bg-ink" />
        <span aria-hidden className="absolute -bottom-2.5 -left-[11px] size-5 rounded-full bg-ink" />
      </span>
    </a>
  );
}
