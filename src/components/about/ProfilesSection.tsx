import { Linkedin } from "lucide-react";
import Crop from "@/components/home/Crop";
import Reveal from "@/components/home/Reveal";
import subhash from "@/assets/site/subhash-profile.webp";
import rishit from "@/assets/site/rishit-profile.webp";

interface Role {
  place: string;
  did: string;
  /** Results belong to an earlier role, never to CollabUp. The label is always shown with the figure. */
  result?: { figure: string; label: string };
}

interface Founder {
  name: string;
  role: string;
  photo: string;
  lead: string;
  bio: string;
  history: Role[];
  ask: string;
  linkedin: string;
}

const founders: Founder[] = [
  {
    name: "Subhash Bishnoi",
    role: "Co-founder, AI Engineering",
    photo: subhash,
    lead: "Subhash designs and builds the systems.",
    bio: "He works on production machine learning, retrieval and conversational AI. On your project he owns the architecture, the code and what happens when something fails.",
    history: [
      {
        place: "1Buy.AI",
        did: "Built AI systems for supply chain and procurement.",
        result: { figure: "$2M+", label: "saved in procurement costs. Founder result, earlier role." },
      },
      {
        place: "TNQ Tech",
        did: "Automated enterprise document workflows.",
        result: { figure: "60%", label: "less processing time. Founder result, earlier role." },
      },
      { place: "CogniScale", did: "Built this conversational AI platform for enterprises." },
    ],
    ask: "Whether your data is ready, what the system should look like and what it will take to keep it running.",
    linkedin: "https://linkedin.com/in/subhash-bishnoi-a068a42b1",
  },
  {
    name: "Rishit Rastogi",
    role: "Co-founder, AI Strategy and Operations",
    photo: rishit,
    lead: "Rishit works out what is worth building, and why.",
    bio: "He works on AI strategy, agent design and financial crime AI. On your project he owns the business case, the controls and how your teams take the system on.",
    history: [
      { place: "HSBC", did: "Worked in financial crime analytics, where a wrong answer has consequences." },
      { place: "M2P Fintech", did: "Built agentic AI systems for a fintech company, including work on merchant analytics." },
      { place: "BuildShip Agentic AI Hackathon", did: "Won this competition for building with AI agents." },
    ],
    ask: "Which use case to back first, where a person must stay in control and how to bring your teams with you.",
    linkedin: "https://linkedin.com/in/rishit-rastogi-1aa545208",
  },
];

const Profile = ({ f }: { f: Founder }) => (
  <article className="grid gap-8 lg:row-span-4 lg:grid-rows-subgrid lg:gap-10">
    <Reveal>
      <Crop src={f.photo} alt={`${f.name} in a dark suit at Global Fintech Fest 2026`} size={[640, 800]} region={[0, 0, 640, 800]} className="rounded-lg lg:max-w-[460px]" />
    </Reveal>
    <Reveal>
      <h3 className="text-[2.25rem] font-semibold leading-none tracking-[-0.035em] md:text-5xl">{f.name}</h3>
      <p className="mt-3 text-[17px] font-semibold text-ember">{f.role}</p>
      <p className="mt-7 text-2xl font-semibold leading-snug tracking-tight">{f.lead}</p>
      <p className="mt-3 text-[17px] leading-relaxed text-muted-foreground">{f.bio}</p>
    </Reveal>
    <Reveal>
      <h4 className="text-[17px] font-semibold tracking-normal">Before and alongside CollabUp</h4>
      <ul className="mt-4">
        {f.history.map((h) => (
          <li key={h.place} className="border-t border-ink/20 py-5">
            <p className="text-xl font-semibold tracking-tight">{h.place}</p>
            <p className="mt-1 text-[17px] leading-relaxed text-muted-foreground">{h.did}</p>
            {h.result && (
              <p className="mt-3 flex items-baseline gap-3">
                <span className="text-4xl font-semibold tracking-[-0.04em] text-ember">{h.result.figure}</span>
                <span className="text-[15px] leading-snug">{h.result.label}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Reveal>
    <Reveal>
      <div className="h-full rounded-lg bg-white p-6 md:p-8">
        <h4 className="text-[17px] font-semibold tracking-normal">Ask {f.name.split(" ")[0]} about</h4>
        <p className="mt-2 text-[17px] leading-relaxed text-muted-foreground">{f.ask}</p>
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
      </div>
    </Reveal>
  </article>
);

const ProfilesSection = () => (
  <section className="bg-mist py-24 md:py-36">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="max-w-[12ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:col-span-7">
          Who you will be working with
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
          The results below come from our earlier roles, not from CollabUp clients.
        </p>
      </Reveal>
      <div className="mt-14 grid gap-x-8 gap-y-24 md:mt-20 lg:grid-cols-2 lg:grid-rows-[repeat(4,auto)] lg:gap-x-16 lg:gap-y-10">
        {founders.map((f) => (
          <Profile key={f.name} f={f} />
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Portraits taken at Global Fintech Fest 2026, which we attended.</p>
    </div>
  </section>
);

export default ProfilesSection;
