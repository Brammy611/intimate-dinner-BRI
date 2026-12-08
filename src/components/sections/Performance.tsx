import Image from "next/image";
import type { EventContent } from "@/content";
import sianne from "@/assets/sianneaw.png";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Performance({ content }: { content: EventContent["performance"] }) {
  return (
    <Section id="special-performance" sideOffset="30%">
      <Reveal className="text-center">
        <h2 className="section-title">{content.title}</h2>
      </Reveal>

      <Reveal delay={150} className="mt-10 text-center">
        {/* Foto sudah termasuk bingkai & efek pop-out kepala di atas bingkai */}
        <Image
          src={sianne}
          alt={`${content.name}, ${content.role}`}
          className="mx-auto h-auto w-[min(62vw,15rem)] md:w-[19rem]"
          sizes="(min-width: 768px) 19rem, 62vw"
        />
        <p className="mt-4 text-[clamp(1.25rem,1.05rem+0.8vw,1.85rem)] font-extrabold">
          {content.name}
        </p>
        <p className="text-[clamp(1rem,0.9rem+0.4vw,1.3rem)]">{content.role}</p>
      </Reveal>
    </Section>
  );
}
