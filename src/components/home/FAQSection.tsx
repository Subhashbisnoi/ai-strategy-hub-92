import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Reveal from "./Reveal";

const faqs = [
  {
    q: "Who will do the work?",
    a: "Subhash and Rishit lead every engagement themselves. Subhash runs engineering and Rishit runs strategy and operations. If a project needs more people, we tell you who they are and what they will do.",
  },
  {
    q: "Do we need a technical team of our own?",
    a: "No. We can handle architecture, build, deployment and monitoring. If you have a team, we work inside it and hand over as we go.",
  },
  {
    q: "Will this work with the systems we already have?",
    a: "Usually, yes. We connect to CRMs, ERPs, databases, APIs and older internal systems. We check access and data quality during Diagnose, so any blocker shows up before you commit to a build.",
  },
  {
    q: "How do you handle sensitive data?",
    a: "We agree hosting, access and retention with your security team before any build starts. Agents get only the permissions they need, and a person approves the actions you decide are sensitive.",
  },
  {
    q: "What are GEO and AEO?",
    a: "Generative engine optimisation and answer engine optimisation. Both mean improving how AI tools such as ChatGPT, Gemini, Perplexity and Google AI answers describe and cite your company. No one can guarantee a citation. We can measure where you stand and fix what holds you back.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on to monitor quality, cost and usage, or we train your team to do it. You decide which before we launch.",
  },
];

const FAQSection = () => (
  <section className="bg-mist py-24 md:py-36">
    <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-4">
        <h2 className="max-w-[10ch] text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.04em]">
          What leaders ask us first
        </h2>
        <p className="mt-6 max-w-xs text-lg leading-relaxed text-muted-foreground">
          Something else on your mind?{" "}
          <Link
            to="/contact"
            className="font-semibold text-ink underline decoration-ember decoration-2 underline-offset-4 hover:text-ember"
          >
            Ask us directly
          </Link>
          .
        </p>
      </Reveal>
      <Accordion type="single" collapsible defaultValue="faq-0" className="lg:col-span-8">
        {faqs.map((f, i) => (
          <AccordionItem key={f.q} value={`faq-${i}`} className="border-b-0 border-t border-ink/20">
            <AccordionTrigger className="gap-6 py-6 text-left text-xl font-semibold tracking-tight hover:text-ember hover:no-underline md:text-2xl [&>svg]:h-5 [&>svg]:w-5">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="max-w-2xl pb-8 text-[17px] leading-relaxed text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
