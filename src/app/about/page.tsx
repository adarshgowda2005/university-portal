import { AdmissionJourney } from "@/components/AdmissionJourney";
import { LegacyHero } from "@/components/LegacyHero";
import { InteractiveTimeline } from "@/components/InteractiveTimeline";
import { LeadershipSpotlight } from "@/components/LeadershipSpotlight";

export const metadata = {
  title: "About Us — Shree Sigandooreswari Educational Trust",
  description: "Our legacy, historic milestones, and the leadership shaping futures.",
};

export default function AboutPage() {
  return (
    <>
      {/* 1. Cinematic Text-Mask Hero */}
      <LegacyHero />

      {/* 2. Scroll-Driven Interactive Timeline */}
      <InteractiveTimeline />

      {/* 3. Leadership & Faculty Spotlight Grid */}
      <LeadershipSpotlight />

      {/* 4. Admission Journey (Pre-existing) */}
      <AdmissionJourney />
    </>
  );
}
