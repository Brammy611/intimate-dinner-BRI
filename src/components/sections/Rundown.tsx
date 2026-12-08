import type { EventContent } from "@/content";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Rundown({ content }: { content: EventContent["rundown"] }) {
  return (
    <Section id="rundown">
      <Reveal>
        <h2 className="section-title text-center">{content.title}</h2>
      </Reveal>

      <ol className="mx-auto mt-14 max-w-sm space-y-6 md:max-w-xl md:space-y-7">
        {content.items.map((item, i) => (
          <Reveal key={`${item.waktu}-${item.agenda}`} delay={i * 60}>
            <li className="grid grid-cols-[6rem_1fr] items-center gap-5 md:grid-cols-[8.5rem_1fr] md:gap-8">
              <span className="gradient-pill rounded-full py-1.5 text-center text-[clamp(0.85rem,0.8rem+0.3vw,1.15rem)] font-semibold text-white tabular-nums">
                {item.waktu}
              </span>
              <span className="text-[clamp(0.85rem,0.8rem+0.35vw,1.2rem)] font-semibold leading-snug">
                {item.agenda}
              </span>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
