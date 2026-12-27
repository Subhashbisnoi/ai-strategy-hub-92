import { MotionConfig } from "framer-motion";
import AboutHero from "@/components/about/AboutHero";
import OriginSection from "@/components/about/OriginSection";
import ProfilesSection from "@/components/about/ProfilesSection";
import ExperienceSection from "@/components/about/ExperienceSection";
import WorkingWithUs from "@/components/about/WorkingWithUs";
import AboutCTA from "@/components/about/AboutCTA";

const About = () => (
  <MotionConfig reducedMotion="user">
    <main>
      <AboutHero />
      <OriginSection />
      <ProfilesSection />
      <ExperienceSection />
      <WorkingWithUs />
      <AboutCTA />
    </main>
  </MotionConfig>
);

export default About;
