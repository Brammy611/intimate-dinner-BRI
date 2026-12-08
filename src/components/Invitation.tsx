import { event } from "@/content";
import { Opening } from "./sections/Opening";
import { Hero } from "./sections/Hero";
import { EventInfo } from "./sections/EventInfo";
import { DressCode } from "./sections/DressCode";
import { Rundown } from "./sections/Rundown";
import { Performance } from "./sections/Performance";
import { Maps } from "./sections/Maps";
import { Closing } from "./sections/Closing";

type Props = {
  /** Token tamu; Promise agar hanya bagian nama yang menunggu (Cache Components) */
  token: Promise<string | string[] | undefined>;
};

export function Invitation({ token }: Props) {
  return (
    <main className="overflow-x-clip">
      <Opening content={event.opening} />
      <Hero content={event.hero} token={token} />
      <EventInfo content={event.event} />
      <DressCode content={event.dressCode} startsAt={event.event.startsAt} />
      <Rundown content={event.rundown} />
      <Performance content={event.performance} />
      <Maps content={event.maps} />
      <Closing content={event.closing} />
    </main>
  );
}
