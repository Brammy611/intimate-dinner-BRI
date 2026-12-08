import type { EventContent } from "@/content";
import { CalendarIcon, PinIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

const card =
  "gradient-border flex h-full flex-col items-center justify-center gap-3 rounded-2xl px-5 py-7 text-center text-[clamp(1rem,0.92rem+0.35vw,1.3rem)] font-extrabold leading-snug md:rounded-3xl md:px-8 md:py-10";

export function EventInfo({ content }: { content: EventContent["event"] }) {
  return (
    <Section id="waktu-tempat">
      <Reveal>
        <h2 className="section-title text-center">{content.title}</h2>
      </Reveal>

      <div className="mx-auto mt-14 grid max-w-sm gap-14 md:mt-16 md:max-w-4xl md:grid-cols-2 md:gap-10">
        <Reveal delay={100}>
          <div className={card}>
            <CalendarIcon className="h-9 w-9 text-bri-cyan md:h-11 md:w-11" />
            <p>{content.dateLabel}</p>
            <p>{content.timeLabel}</p>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className={card}>
            <PinIcon className="h-9 w-9 self-start text-bri-cyan md:h-11 md:w-11" />
            <p className="text-balance">{content.address}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
