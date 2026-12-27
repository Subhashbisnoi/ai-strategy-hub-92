import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/home/Reveal";

const AboutCTA = () => (
  <section className="bg-mist py-12 md:py-24">
    <Reveal className="container mx-auto grid gap-6 px-6 lg:grid-cols-12 lg:items-center lg:gap-8">
      <h2 className="heading-display lg:col-span-6">Ask us the hard questions</h2>
      <div className="lg:col-span-6">
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          Bring the project, the doubts and the people who will have to sign it off. Both of us will answer.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/contact" className="button-primary group">
            Talk to the founders
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            to="/#services"
            className="inline-flex min-h-11 items-center text-[17px] font-semibold underline decoration-ember decoration-2 underline-offset-8 hover:text-ember-deep"
          >
            See our services
          </Link>
        </div>
      </div>
    </Reveal>
  </section>
);

export default AboutCTA;
