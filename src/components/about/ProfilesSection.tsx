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
      {
        place: "M2P Fintech",
        did: "Built agentic AI systems for a fintech company, including work on merchant analytics.",
      },
      { place: "BuildShip Agentic AI Hackathon", did: "Won this competition for building with AI agents." },
    ],
    ask: "Which use case to back first, where a person must stay in control and how to bring your teams with you.",
    linkedin: "https://linkedin.com/in/rishit-rastogi-1aa545208",
  },
];

const Profile = ({ f }: { f: Founder }) => (
  <article className="grid gap-6 lg:row-span-3 lg:grid-rows-subgrid lg:gap-8">
    <Reveal>
      <div className="flex items-end gap-5 md:gap-7">
        <Crop
          src={f.photo}
          alt={`${f.name} in a dark suit at Global Fintech Fest 2026`}
          size={[640, 800]}
          region={[60, 20, 520, 640]}
          className="w-32 shrink-0 rounded-lg md:w-56"
        />
        <div>
          <h3 className="text-[1.75rem] font-semibold leading-none tracking-[-0.035em] md:text-[2.5rem]">{f.name}</h3>
          <p className="mt-3 text-base font-medium leading-snug text-muted-foreground md:text-[17px]">{f.role}</p>
        </div>
      </div>
      <p className="mt-6 text-xl font-semibold leading-snug tracking-tight">{f.lead}</p>
      <p className="mt-3 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">{f.bio}</p>
    </Reveal>
    <Reveal>
      <h4 className="text-[17px] font-semibold tracking-normal">Where {f.name.split(" ")[0]} has worked</h4>
      <ul className="mt-4">
        {f.history.map((h) => (
          <li key={h.place} className="border-t border-ink/20 py-4">
            <p className="text-lg font-semibold tracking-tight">{h.place}</p>
            <p className="mt-1 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
              {h.did}
            </p>
            {h.result && (
              <p className="mt-3 flex items-baseline gap-3">
                <span className="shrink-0 text-2xl font-semibold tracking-[-0.03em]">{h.result.figure}</span>
                <span className="text-base leading-snug">{h.result.label}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </Reveal>
    <Reveal>
      <div className="h-full rounded-lg bg-white p-6 md:p-8">
        <h4 className="text-[17px] font-semibold tracking-normal">Ask {f.name.split(" ")[0]} about</h4>
        <p className="mt-2 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
          {f.ask}
        </p>
        <a
          href={f.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${f.name} on LinkedIn`}
          className="mt-3 inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-ember decoration-2 underline-offset-[6px] transition-colors hover:text-ember-deep"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          LinkedIn
        </a>
      </div>
    </Reveal>
  </article>
);

const ProfilesSection = () => (
  <section className="bg-mist py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Who you will be working with</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed lg:col-span-6">
          The results below come from our earlier roles, not from CollabUp clients.
        </p>
      </Reveal>
      <div className="mt-9 grid gap-x-8 gap-y-14 md:mt-14 lg:grid-cols-2 lg:grid-rows-[repeat(3,auto)] lg:gap-x-16 lg:gap-y-10">
        {founders.map((f) => (
          <Profile key={f.name} f={f} />
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Portraits taken at Global Fintech Fest 2026, which we attended.
      </p>
    </div>
  </section>
);

export default ProfilesSection;
