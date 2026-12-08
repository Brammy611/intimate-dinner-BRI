import Image from "next/image";
import type { EventContent } from "@/content";
import hadiah from "@/assets/hadiah_lucky_ride.png";
import panah from "@/assets/panah.svg";
import pojokKiriAtas from "@/assets/pojok_kiri_atas.svg";
import pojokKananAtas from "@/assets/pojok_kanan_atas.svg";

export function Opening({ content }: { content: EventContent["opening"] }) {
  return (
    <section className="relative min-h-svh w-full p-2.5 md:p-4">
      {/* Bingkai luar bergradasi */}
      <div
        className="gradient-border relative flex min-h-[calc(100svh-1.25rem)] flex-col items-center justify-between overflow-hidden rounded-[28px] px-6 pb-6 pt-[min(6rem,10svh)] text-center md:min-h-[calc(100svh-2rem)] md:rounded-[40px]"
        style={{ "--gb-width": "4px" } as React.CSSProperties}
      >
        <div aria-hidden>
          <Image
            src={pojokKiriAtas}
            alt=""
            className="pointer-events-none absolute left-0 top-0 origin-top-left select-none md:scale-125 lg:scale-150"
          />
          <Image
            src={pojokKananAtas}
            alt=""
            className="pointer-events-none absolute right-0 top-0 origin-top-right select-none md:scale-125 lg:scale-150"
          />
        </div>

        <div className="font-display leading-[1.05] text-bri-blue">
          <h1>
            <span className="block text-[min(clamp(1.75rem,1.2rem+2.6vw,3.5rem),5.5svh)] font-black tracking-tight">
              {content.titleTop}
            </span>
            {content.titleMain.map((line) => (
              <span
                key={line}
                className="block text-[min(clamp(2.6rem,1.6rem+4.5vw,5.75rem),9svh)] font-black tracking-tight"
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-2 font-sans text-[clamp(0.95rem,0.85rem+0.5vw,1.35rem)] font-semibold">
            {content.subtitle}
          </p>
        </div>

        <Image
          src={hadiah}
          alt="Hadiah Lucky Ride: motor listrik, skuter, jam tangan, emas, dan ponsel"
          priority
          className="my-4 h-auto w-[min(86vw,34rem,38svh)]"
          sizes="(min-width: 1024px) 34rem, 86vw"
        />

        <p className="font-display text-[min(clamp(2.75rem,1.8rem+4.5vw,5.5rem),8.5svh)] font-black leading-none tracking-tight text-bri-cyan">
          {content.label}
        </p>

        <a
          href="#hero"
          aria-label="Gulir ke undangan"
          className="animate-nudge mt-6 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bri-blue"
        >
          <Image src={panah} alt="" />
        </a>
      </div>
    </section>
  );
}
