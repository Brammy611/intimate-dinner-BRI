import Image from "next/image";
import type { ReactNode } from "react";
import pojokKiriAtas from "@/assets/pojok_kiri_atas.svg";
import pojokKananAtas from "@/assets/pojok_kanan_atas.svg";
import pinggirKanan from "@/assets/pinggir_kanan.svg";
import pojokKiriBawah from "@/assets/pojok_kiri_bawah.svg";

type Props = {
  id?: string;
  children: ReactNode;
  className?: string;
  /** Tampilkan kotak dekoratif di sudut (default: true) */
  decorations?: boolean;
  /** Posisi dekorasi pinggir kanan dari bawah, mis. "20%" */
  sideOffset?: string;
};

/** Dekorasi diskalakan bertahap tanpa mengubah width/height SVG aslinya */
const deco = "pointer-events-none absolute select-none md:scale-125 lg:scale-150";

export function Section({
  id,
  children,
  className = "",
  decorations = true,
  sideOffset = "13%",
}: Props) {
  return (
    <section
      id={id}
      className={`relative flex min-h-svh w-full items-center justify-center overflow-hidden px-[3.75rem] py-28 md:px-24 lg:px-32 ${className}`}
    >
      {decorations && (
        <div aria-hidden>
          <Image src={pojokKiriAtas} alt="" className={`${deco} left-0 top-0 origin-top-left`} />
          <Image src={pojokKananAtas} alt="" className={`${deco} right-0 top-0 origin-top-right`} />
          <Image
            src={pinggirKanan}
            alt=""
            className={`${deco} right-0 origin-right`}
            style={{ bottom: sideOffset }}
          />
          <Image
            src={pojokKiriBawah}
            alt=""
            className={`${deco} bottom-0 left-0 origin-bottom-left`}
          />
        </div>
      )}
      <div className="relative z-10 mx-auto w-full max-w-[1200px]">{children}</div>
    </section>
  );
}
