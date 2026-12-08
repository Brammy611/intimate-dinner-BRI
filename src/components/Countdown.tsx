"use client";

import { useEffect, useState } from "react";

type Parts = { hari: number; jam: number; menit: number };

/**
 * Selisih dihitung dari timestamp absolut (target ISO berzona +07:00),
 * jadi hasilnya mengikuti WIB, bukan jam lokal perangkat tamu.
 */
function remaining(target: number): Parts | null {
  const ms = target - Date.now();
  if (ms <= 0) return null;
  const totalMinutes = Math.floor(ms / 60_000);
  return {
    hari: Math.floor(totalMinutes / 1440),
    jam: Math.floor((totalMinutes % 1440) / 60),
    menit: totalMinutes % 60,
  };
}

const LABELS: { key: keyof Parts; label: string }[] = [
  { key: "hari", label: "Hari" },
  { key: "jam", label: "Jam" },
  { key: "menit", label: "Menit" },
];

type Props = {
  target: string;
  doneLabel: string;
};

export function Countdown({ target, doneLabel }: Props) {
  const time = new Date(target).getTime();
  // undefined = belum dihitung (render server), null = acara sudah mulai
  const [parts, setParts] = useState<Parts | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setParts(remaining(time));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [time]);

  if (parts === null) {
    return <p className="py-4 text-xl font-extrabold">{doneLabel}</p>;
  }

  return (
    <div className="flex items-start justify-center gap-1 sm:gap-4" aria-live="polite">
      {LABELS.map(({ key, label }, i) => (
        <div key={key} className="flex items-start gap-1 sm:gap-4">
          {i > 0 && (
            <span className="font-display text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-black leading-none">
              :
            </span>
          )}
          <div className="flex w-[clamp(3.5rem,2.8rem+3vw,6.5rem)] flex-col items-center">
            <span className="font-display text-[clamp(2.5rem,1.8rem+3vw,4.5rem)] font-black leading-none tabular-nums">
              {parts ? String(parts[key]).padStart(2, "0") : "00"}
            </span>
            <span className="mt-1 text-[clamp(0.95rem,0.85rem+0.4vw,1.25rem)]">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
