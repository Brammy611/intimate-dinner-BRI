import Image from "next/image";
import type { EventContent } from "@/content";
import logoBri from "@/assets/logo_bri.png";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Closing({ content }: { content: EventContent["closing"] }) {
  return (
    <Section id="penutup">
      <Reveal className="text-center">
        <p className="mx-auto max-w-[19rem] text-[clamp(1rem,0.9rem+0.4vw,1.35rem)] font-semibold leading-relaxed md:max-w-md">
          {content.message}
        </p>
        <Image
          src={logoBri}
          alt="Logo Bank Rakyat Indonesia"
          className="mx-auto mt-24 h-auto w-[min(66vw,16rem)] md:w-[18rem]"
          sizes="(min-width: 768px) 18rem, 66vw"
        />
      </Reveal>
    </Section>
  );
}
