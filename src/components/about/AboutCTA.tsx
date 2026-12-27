import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";

const AboutCTA = () => (
  <section className="bg-ember py-24 text-white md:py-36">
    <Reveal className="container mx-auto grid gap-10 px-6 lg:grid-cols-12 lg:items-end lg:gap-8">
      <h2 className="max-w-[11ch] text-[clamp(2.75rem,7vw,6.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] lg:col-span-7">
        Ask us the hard questions.
      </h2>
      <div className="lg:col-span-4 lg:col-start-9">
        <p className="text-lg leading-relaxed md:text-xl md:leading-relaxed">
          Bring the project, the doubts and the people who will have to sign it off. Both of us will answer.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link
            to="/contact"
            className="group inline-flex h-14 items-center gap-3 rounded-md bg-white px-7 text-[17px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Talk to the founders
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/#services"
            className="py-2 text-[17px] font-semibold underline decoration-white/60 decoration-2 underline-offset-8 hover:decoration-white"
          >
            See our services
          </Link>
        </div>
      </div>
    </Reveal>
  </section>
);

export default AboutCTA;
