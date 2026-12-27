import { Link } from "react-router-dom";
import { ArrowRight, Linkedin } from "lucide-react";
import Crop from "./Crop";
import Reveal from "./Reveal";
import subhash from "@/assets/site/subhash-profile.webp";
import rishit from "@/assets/site/rishit-profile.webp";

interface Founder {
  name: string;
  role: string;
  photo: string;
  region: [number, number, number, number];
  bio: string;
  linkedin: string;
}

const founders: Founder[] = [
  {
    name: "Subhash Bishnoi",
    role: "Co-founder, AI Engineering",
    photo: subhash,
    region: [165, 36, 310, 372],
    bio: "Subhash leads the build. He built AI supply chain systems at 1Buy.AI, automated enterprise document workflows at TNQ Tech and created CogniScale, a conversational AI platform for enterprises.",
    linkedin: "https://linkedin.com/in/subhash-bishnoi-a068a42b1",
  },
  {
    name: "Rishit Rastogi",
    role: "Co-founder, AI Strategy and Operations",
    photo: rishit,
    region: [119, 36, 310, 372],
    bio: "Rishit leads strategy and operations. He worked in financial crime analytics at HSBC and built agentic AI systems at M2P Fintech.",
    linkedin: "https://linkedin.com/in/rishit-rastogi-1aa545208",
  },
];

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-base font-semibold underline decoration-ember decoration-2 underline-offset-[6px] hover:text-ember-deep";

const FoundersSection = () => (
  <section id="founders" className="bg-mist py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Both founders lead every engagement</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-muted-foreground md:text-lg md:leading-relaxed lg:col-span-6">
          You will deal with Subhash and Rishit directly, on every service. India AI Pods is the one service where we
          also hire a team for you, and the founders still lead it.
        </p>
      </Reveal>
      <ul className="mt-7 grid gap-x-8 gap-y-5 md:mt-14 lg:grid-cols-2">
        {founders.map((f) => (
          <li key={f.name} className="border-t border-ink/20 pt-5 md:pt-6">
            <div className="flex items-center gap-5 md:items-start md:gap-7">
              <Crop
                src={f.photo}
                alt={`Portrait of ${f.name}`}
                size={[640, 800]}
                region={f.region}
                className="w-20 shrink-0 rounded-md md:w-36"
              />
              <div>
                <h3 className="heading-quiet">{f.name}</h3>
                <p className="mt-1 text-base font-medium text-muted-foreground">{f.role}</p>
                <div className="hidden md:block">
                  <p className="mt-4 text-base leading-relaxed md:text-[17px] md:leading-relaxed">{f.bio}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-base leading-relaxed md:hidden">{f.bio}</p>
            <a
              href={f.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${f.name} on LinkedIn`}
              className={`${linkClass} mt-1 md:ml-[10.75rem]`}
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
          </li>
        ))}
      </ul>
      <Link to="/about" className={`${linkClass} group mt-3 md:mt-10`}>
        More about us
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default FoundersSection;
