import { Linkedin } from "lucide-react";
import Crop from "./Crop";
import Reveal from "./Reveal";
import expo from "@/assets/site/founders-expo.webp";

const founders = [
  {
    name: "Subhash Bishnoi",
    role: "Co-founder, AI Engineering",
    bio: "Subhash leads the build. He built AI supply chain systems at 1Buy.AI, automated enterprise document workflows at TNQ Tech and created CogniScale, a conversational AI platform for enterprises.",
    bring: "production machine learning, retrieval, language models and conversational AI",
    linkedin: "https://linkedin.com/in/subhash-bishnoi-a068a42b1",
  },
  {
    name: "Rishit Rastogi",
    role: "Co-founder, AI Strategy and Operations",
    bio: "Rishit leads strategy and operations. He worked in financial crime analytics at HSBC and built agentic AI systems at M2P Fintech.",
    bring: "AI strategy, agent design, financial crime AI and graph data",
    linkedin: "https://linkedin.com/in/rishit-rastogi-1aa545208",
  },
];

const Bio = ({ f }: { f: (typeof founders)[number] }) => (
  <>
    <h3 className="text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">{f.name}</h3>
    <p className="mt-2 text-[17px] font-semibold text-ember">{f.role}</p>
    <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">{f.bio}</p>
    <p className="mt-6 border-t border-ink/20 pt-5 text-[15px] leading-relaxed">
      <span className="font-semibold">Brings </span>
      {f.bring}.
    </p>
    <a
      href={f.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${f.name} on LinkedIn`}
      className="mt-5 inline-flex items-center gap-2 py-1 text-[15px] font-semibold underline decoration-ember decoration-2 underline-offset-[6px] transition-colors hover:text-ember"
    >
      <Linkedin className="h-4 w-4" aria-hidden="true" />
      LinkedIn
    </a>
  </>
);

const FoundersSection = () => (
  <section id="founders" className="bg-mist py-24 md:py-36">
    <div className="container mx-auto px-6">
      <Reveal>
        <h2 className="text-center text-[clamp(2.05rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          <span className="block">You hire the two of us. </span>
          <span className="block">You get the two of us.</span>
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <Reveal className="md:col-span-2 lg:order-2 lg:col-span-6">
          <figure>
            <Crop
              src={expo}
              alt="Subhash Bishnoi, left, and Rishit Rastogi, right, in suits with a humanoid robot between them at a technology expo"
              size={[963, 1280]}
              region={[30, 200, 800, 600]}
              className="duo rounded-lg"
            />
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              Subhash, left, and Rishit on the expo floor, with a robot for company
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="lg:order-1 lg:col-span-3" delay={0.08}>
          <Bio f={founders[0]} />
        </Reveal>
        <Reveal className="lg:order-3 lg:col-span-3" delay={0.16}>
          <Bio f={founders[1]} />
        </Reveal>
      </div>
    </div>
  </section>
);

export default FoundersSection;
