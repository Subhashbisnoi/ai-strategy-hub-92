import { Linkedin, Phone } from "lucide-react";
import Crop from "@/components/home/Crop";
import { CONTACT_EMAIL, FOUNDER_PHONES } from "@/data/contact";
import subhash from "@/assets/site/subhash-profile.webp";
import rishit from "@/assets/site/rishit-profile.webp";

const founders = [
  {
    name: "Subhash Bishnoi",
    role: "Co-founder, AI Engineering",
    photo: subhash,
    region: [165, 36, 310, 388] as [number, number, number, number],
    phone: FOUNDER_PHONES.subhash,
    linkedin: "https://linkedin.com/in/subhash-bishnoi-a068a42b1",
  },
  {
    name: "Rishit Rastogi",
    role: "Co-founder, AI Strategy and Operations",
    photo: rishit,
    region: [119, 36, 310, 388] as [number, number, number, number],
    phone: FOUNDER_PHONES.rishit,
    linkedin: "https://linkedin.com/in/rishit-rastogi-1aa545208",
  },
];

const linkClass =
  "inline-flex min-h-11 items-center gap-2.5 text-[17px] font-semibold underline decoration-ember-bright decoration-2 underline-offset-[6px] transition-colors hover:text-ember-bright focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white";

const FounderContacts = () => (
  <aside aria-labelledby="reach-us" className="rounded-lg bg-ink p-7 text-white md:p-10">
    <h2 id="reach-us" className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">
      Or reach us directly
    </h2>
    <ul className="mt-7">
      {founders.map((founder) => (
        <li key={founder.name} className="flex gap-5 border-t border-white/20 py-7 sm:gap-6">
          <Crop
            src={founder.photo}
            alt={`Portrait of ${founder.name}`}
            size={[640, 800]}
            region={founder.region}
            className="w-24 shrink-0 self-start rounded-md sm:w-32 lg:w-24 xl:w-32"
          />
          <div className="min-w-0">
            <h3 className="text-2xl font-semibold leading-tight tracking-[-0.025em]">{founder.name}</h3>
            <p className="mt-1 text-base leading-snug text-ink-muted">{founder.role}</p>
            <div className="mt-3 flex flex-col items-start">
              <a href={founder.phone.href} className={linkClass}>
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="sr-only">Call {founder.name} on </span>
                <span className="sm:whitespace-nowrap">{founder.phone.display}</span>
              </a>
              <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
                LinkedIn
                <span className="sr-only"> profile of {founder.name} (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </li>
      ))}
    </ul>
    <address className="border-t border-white/20 pt-6 not-italic">
      <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
        {CONTACT_EMAIL}
      </a>
      <p className="mt-1 text-[17px] text-ink-muted">Delhi and Hyderabad, India</p>
    </address>
  </aside>
);

export default FounderContacts;
