import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import HeroSection from "@/components/home/HeroSection";
import GapSection from "@/components/home/GapSection";
import ServicesSection from "@/components/home/ServicesSection";
import MethodSection from "@/components/home/MethodSection";
import TrackRecordSection from "@/components/home/TrackRecordSection";
import FoundersSection from "@/components/home/FoundersSection";
import FAQSection from "@/components/home/FAQSection";
import FirstCallSection from "@/components/home/FirstCallSection";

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
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        <GapSection />
        <ServicesSection />
        <TrackRecordSection />
        <MethodSection />
        <FoundersSection />
        <FAQSection />
        <FirstCallSection />
      </main>
    </MotionConfig>
  );
};

export default Index;
