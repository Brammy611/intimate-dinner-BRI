import { after, connection } from "next/server";
import { Suspense, type ReactNode } from "react";
import type { EventContent, PublicGuest } from "@/content";
import { getPublicGuest, markGuestOpened } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";

type Props = {
  content: EventContent["hero"];
  /** Token tamu (dari ?to= atau /[token]); dibaca di dalam Suspense */
  token: Promise<string | string[] | undefined>;
};

function GuestCard({ guest, fallbackName }: { guest?: PublicGuest; fallbackName: string }) {
  return (
    <>
      <h1 className="mt-5 font-display text-[clamp(2.25rem,1.6rem+3vw,4.25rem)] font-extrabold leading-[1.12] text-balance break-words">
        {guest?.nama ?? fallbackName}
      </h1>
      {guest?.jabatan && (
        <p className="mt-8 text-[clamp(1rem,0.9rem+0.4vw,1.3rem)] font-bold text-bri-cyan">
          ({guest.jabatan})
        </p>
      )}
      {guest?.instansi && (
        <p className="mt-6 text-[clamp(1rem,0.9rem+0.4vw,1.3rem)] font-bold">{guest.instansi}</p>
      )}
    </>
  );
}

async function GuestFromToken({
  token,
  fallbackName,
}: {
  token: Props["token"];
  fallbackName: string;
}) {
  // Selalu dirender saat request (bukan saat build) agar "dibuka_pada" tercatat
  // ketika tamu benar-benar membuka link, juga untuk link /<token>.
  await connection();
  const raw = await token;
  const value = (Array.isArray(raw) ? raw[0] : raw)?.trim();
  const guest = await getPublicGuest(value);
  if (guest && value) {
    // Catat "dibuka_pada" setelah respons terkirim, tidak memperlambat halaman
    after(() => markGuestOpened(value));
  }
  return <GuestCard guest={guest ?? undefined} fallbackName={fallbackName} />;
}

function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="relative border-l-2 border-bri-blue/30 pl-6 text-center text-[clamp(1rem,0.92rem+0.35vw,1.25rem)] leading-relaxed md:pl-10">
      <span
        aria-hidden
        className="absolute -left-1 -top-2 font-serif text-5xl leading-none text-bri-blue/40"
      >
        &ldquo;
      </span>
      {children}
    </blockquote>
  );
}

export function Hero({ content, token }: Props) {
  return (
    <Section id="hero" sideOffset="45%">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16">
        <Reveal className="text-center">
          <p className="text-[clamp(1rem,0.9rem+0.4vw,1.3rem)] font-semibold">{content.greeting}</p>
          <Suspense fallback={<GuestCard fallbackName={content.fallbackName} />}>
            <GuestFromToken token={token} fallbackName={content.fallbackName} />
          </Suspense>
        </Reveal>

        <Reveal delay={150}>
          <Quote>
            {content.intro}
            <strong className="block font-extrabold">{content.eventName}</strong>
            {content.closing}
          </Quote>
        </Reveal>
      </div>
    </Section>
  );
}
