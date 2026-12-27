import { ChevronDown } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Who will do the work?",
    a: "Subhash and Rishit lead every engagement themselves. Subhash runs engineering and Rishit runs strategy and operations. If a project needs more people, we tell you who they are and what they will do.",
  },
  {
    q: "Do you have client results to show us?",
    a: "We have not published any yet. CollabUp is a young firm, and the results on this page come from the founders' earlier roles. We say so beside each number.",
  },
  {
    q: "What if AI is the wrong answer?",
    a: "We tell you on the first call. If a rule, a report or a process change would fix the problem, that is what we will suggest.",
  },
  {
    q: "Do we need our own technical team?",
    a: "No. We can handle architecture, build, deployment and monitoring. If you have a team, we work inside it and hand over as we go.",
  },
  {
    q: "Will it work with our existing systems?",
    a: "Usually, yes. We connect to CRMs, ERPs, databases, APIs and older internal systems. We check access and data quality during Diagnose, so any blocker shows up before you commit to a build.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "We agree hosting, access and retention with your security team before any build starts. Agents get only the permissions they need, and a person approves the actions you decide are sensitive.",
  },
  {
    q: "Can you guarantee AI will cite us?",
    a: "No one can. ChatGPT, Gemini, Perplexity and Google decide what they show. We can measure where you stand and fix what holds you back.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on to monitor quality, cost and usage, or we train your team to do it. You decide which before we launch.",
  },
];

/* Native details elements, so every answer is in the prerendered HTML and opens without JavaScript. */
const FAQSection = () => (
  <section className="bg-background py-12 md:py-28">
    <div className="container mx-auto grid gap-6 px-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h2 className="heading-display lg:max-w-[12ch]">Questions worth asking us</h2>
      </Reveal>
      <div className="lg:col-span-8">
        {faqs.map((f) => (
          <details key={f.q} className="group border-t border-ink/20 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-3.5 text-[17px] font-semibold leading-snug tracking-tight hover:text-ember-deep focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-ember md:py-5 md:text-xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="max-w-2xl pb-5 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;
