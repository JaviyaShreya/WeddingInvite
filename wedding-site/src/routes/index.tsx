import { useState } from "react";
import { DoorGate } from "@/components/DoorGate";
import { SiteHeader } from "@/components/SiteHeader";
import { FxCanvas, MusicButton, Toast } from "@/components/Floating";
import { Hero } from "@/components/sections/Hero";
import { SaveTheDate } from "@/components/sections/SaveTheDate";
import { Couple } from "@/components/sections/Couple";
import { Schedule } from "@/components/sections/Schedule";
import { Travel } from "@/components/sections/Travel";
import { Guide } from "@/components/sections/Guide";
import { Rsvp } from "@/components/sections/Rsvp";
import { Wishes } from "@/components/sections/Wishes";
import { Closing } from "@/components/sections/Closing";
import { useScrollReveals } from "@/hooks/useScrollReveals";
import { useMicroInteractions } from "@/hooks/useMicroInteractions";

/**
 * Story order:
 * doors open (reference reel) → hero → save the date → the couple →
 * the celebrations → venue → travel → survival guide → RSVP → wishes → closing.
 */
export function Index() {
  const [replayKey, setReplayKey] = useState(0);
  useScrollReveals();
  useMicroInteractions();

  return (
    <>
      <DoorGate replayKey={replayKey} />
      <SiteHeader />
      <FxCanvas />
      <MusicButton />
      <Toast />
      <main>
        <Hero />
        <SaveTheDate />
        <Couple />
        <Schedule />
        <Travel />
        <Guide />
        <Rsvp />
        <Wishes />
        <Closing onReplay={() => setReplayKey((k) => k + 1)} />
      </main>
    </>
  );
}
