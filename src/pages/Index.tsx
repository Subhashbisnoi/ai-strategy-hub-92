import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import HeroSection from "@/components/home/HeroSection";
import GapSection from "@/components/home/GapSection";
import ServicesSection from "@/components/home/ServicesSection";
import MethodSection from "@/components/home/MethodSection";
import TrackRecordSection from "@/components/home/TrackRecordSection";
import FoundersSection from "@/components/home/FoundersSection";
import FieldSection from "@/components/home/FieldSection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  const { hash, key } = useLocation();

  // React Router does not scroll to anchors. `key` changes on every click, so
  // choosing the same section twice still scrolls.
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash, key]);

  return (
    <MotionConfig reducedMotion="user">
      {/* Pulls saturated blues toward warm grey. Used by .grade-warm in index.css. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <filter id="mute-blue" colorInterpolationFilters="sRGB">
          <feColorMatrix values="0.91 0.01 0.08 0 0  0.02 0.96 0.02 0 0  0.15 0.15 0.68 0 0  0 0 0 1 0" />
        </filter>
      </svg>
      <main>
        <HeroSection />
        <GapSection />
        <ServicesSection />
        <MethodSection />
        <TrackRecordSection />
        <FoundersSection />
        <FieldSection />
        <FAQSection />
        <CTASection />
      </main>
    </MotionConfig>
  );
};

export default Index;
