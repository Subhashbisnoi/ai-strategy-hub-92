import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/data/contact";
import Reveal from "./Reveal";

const agenda = [
  {
    title: "What to bring",
    items: [
      "The process or number you want to change",
      "Where it stopped, if you have tried before",
      "The people who would have to approve it",
    ],
  },
  {
    title: "What we cover",
    items: [
      "Whether AI is the right tool for it",
      "The data and access it would need",
      "What could stop it reaching production",
    ],
  },
  {
    title: "What you leave with",
    items: [
      "A direct answer from both founders",
      "The service to start with, if any",
      "A plain no, if AI is the wrong answer",
    ],
  },
];

const FirstCallSection = () => (
  <section className="bg-mist py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Start with one call</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed lg:col-span-6">
          Both founders join. This is how we use the time.
        </p>
      </Reveal>
      <div className="mt-6 rounded-lg bg-white p-5 ring-1 ring-inset ring-line md:mt-14 md:p-10">
        <div className="grid gap-6 md:grid-cols-3 md:gap-10">
          {agenda.map((a) => (
            <div key={a.title}>
              <h3 className="text-xl font-semibold tracking-tight md:text-2xl md:font-medium">{a.title}</h3>
              <ul className="mt-2 md:mt-5">
                {a.items.map((item) => (
                  <li key={item} className="border-t border-ink/15 py-2 text-base leading-snug md:py-3 md:text-[17px]">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ink/20 pt-5 md:mt-10 md:pt-8">
          <Link to="/contact" className="button-primary group">
            Talk to the founders
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <p className="text-base text-muted-foreground md:text-[17px]">
            We reply within 24 hours. You can also write to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-ink underline decoration-ember decoration-2 underline-offset-4 hover:text-ember-deep"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default FirstCallSection;
