import type { EventContent } from "@/content";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

export function Maps({ content }: { content: EventContent["maps"] }) {
  const q = encodeURIComponent(content.query);
  const embedUrl = `https://maps.google.com/maps?q=${q}&z=16&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

  return (
    <Section id="lokasi" sideOffset="22%">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="text-center md:text-left">
          <h2 className="section-title">{content.title}</h2>
          <p className="mx-auto mt-1 max-w-xs text-[clamp(1rem,0.9rem+0.4vw,1.3rem)] leading-relaxed md:mx-0 md:max-w-md">
            {content.address}
          </p>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-border mt-10 hidden rounded-xl px-4 py-2 text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-medium transition hover:bg-bri-blue/5 md:inline-block"
          >
            {content.buttonLabel}
          </a>
        </Reveal>

        <Reveal delay={150} className="text-center">
          <div className="gradient-border mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-2xl md:max-w-none md:rounded-3xl">
            <iframe
              title={`Peta lokasi: ${content.address}`}
              src={embedUrl}
              className="h-full w-full rounded-[12px] md:rounded-[20px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gradient-border mt-10 inline-block rounded-xl px-4 py-2 text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] font-medium transition hover:bg-bri-blue/5 md:hidden"
          >
            {content.buttonLabel}
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
