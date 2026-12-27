import { MotionConfig } from "framer-motion";
import ContactForm from "@/components/contact/ContactForm";
import FounderContacts from "@/components/contact/FounderContacts";
import WhatHappensNext from "@/components/contact/WhatHappensNext";

const Contact = () => (
  <MotionConfig reducedMotion="user">
    <main id="main">
      <section className="pb-24 pt-16 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid gap-5 pb-10 pt-10 md:pb-12 md:pt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h1 className="text-[clamp(2.75rem,5vw,4.75rem)] font-semibold leading-none tracking-[-0.045em] lg:col-span-7">
              Write to the founders.
            </h1>
            <p className="max-w-[40ch] text-lg leading-relaxed text-muted-foreground lg:col-span-5 lg:pb-2">
              A few lines are enough. We reply within 24 hours with an honest assessment.
            </p>
          </div>
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-8">
            <div className="lg:col-span-7 lg:pr-8">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <FounderContacts />
            </div>
          </div>
        </div>
      </section>
      <WhatHappensNext />
    </main>
  </MotionConfig>
);

export default Contact;
