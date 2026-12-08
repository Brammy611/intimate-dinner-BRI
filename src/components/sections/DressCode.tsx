import Image from "next/image";
import type { EventContent } from "@/content";
import dresscode from "@/assets/dresscode.png";
import { Countdown } from "@/components/Countdown";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

type Props = {
  content: EventContent["dressCode"];
  startsAt: string;
};

export function DressCode({ content, startsAt }: Props) {
  return (
    <Section id="dress-code" sideOffset="36%">
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal className="text-center">
          <h2 className="section-title">{content.title}</h2>
          <p className="text-[clamp(1rem,0.9rem+0.4vw,1.3rem)]">{content.style}</p>
          <Image
            src={dresscode}
            alt={`Contoh pakaian ${content.style}: dua wanita dan dua pria`}
            className="mx-auto mt-8 h-auto w-[min(68vw,20rem)] md:w-[22rem]"
            sizes="(min-width: 768px) 22rem, 68vw"
          />
        </Reveal>

        <Reveal delay={150}>
          <div className="gradient-border mx-auto max-w-md rounded-2xl px-4 pb-8 pt-5 text-center md:rounded-3xl md:px-8 md:pb-10 md:pt-8">
            <p className="mb-5 text-[clamp(1.2rem,1rem+0.8vw,1.75rem)] font-extrabold">
              {content.countdownTitle}
            </p>
            <Countdown target={startsAt} doneLabel={content.countdownDoneLabel} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
