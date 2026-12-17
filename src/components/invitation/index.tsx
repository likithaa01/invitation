"use client";

import { GaneshaSection } from "./ganesha";
import { ScrollInviteSection } from "./scroll-invite";
import { EldersSection } from "./elders";
import { FamilySection } from "./family";
import { OverviewSection } from "./overview";
import { DaySection } from "./day";
import { VenueSection } from "./venue";
import { GallerySection } from "./gallery";
import { RsvpSection } from "./rsvp";
import { ClosingSection } from "./closing";
import { MusicToggle } from "./music";
import { dayOne, dayTwo } from "@/lib/schedule";

export default function Invitation() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <GaneshaSection />
      <ScrollInviteSection />
      <EldersSection />
      <FamilySection />
      <OverviewSection />
      <DaySection
        id="day-1"
        title="DAY 1 — SACRED BEGINNINGS"
        subtitle="Monday, 21 December 2026"
        blocks={dayOne}
        intro="The sacred morning begins with the invocation of Lord Vigneshwara and the purification of our home and family."
      />
      <DaySection
        id="day-2"
        title="DAY 2 — THE AUSPICIOUS CELEBRATION"
        subtitle="Tuesday, 22 December 2026"
        blocks={dayTwo}
        intro="The auspicious day unfolds with Vedic homams and the main muhurtham of the celebration."
      />
      <VenueSection />
      <GallerySection />
      <RsvpSection />
      <ClosingSection />
      <MusicToggle />
    </main>
  );
}
