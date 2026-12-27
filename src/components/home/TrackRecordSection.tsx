import Reveal from "./Reveal";
import oneBuy from "@/assets/1BUY.png";
import tnq from "@/assets/TNQTech.png";
import hsbc from "@/assets/hsbc.svg";
import m2p from "@/assets/M2P.png";

const results = [
  {
    figure: "$2M+",
    label: "saved in procurement costs at 1Buy.AI",
    detail: "Subhash built the AI supply chain systems behind this result, before founding CollabUp.",
    tone: "pl-grid bg-plum text-white",
    span: "lg:col-span-7",
  },
  {
    figure: "60%",
    label: "less document processing time at TNQ Tech",
    detail: "Subhash automated the enterprise document workflows, before founding CollabUp.",
    tone: "bg-saffron pl-6 text-ink lg:pl-12",
    span: "lg:col-span-5",
  },
];

const employers = [
  { src: oneBuy, name: "1Buy.AI", who: "Subhash", w: 285, h: 84, cls: "h-8" },
  { src: tnq, name: "TNQ Tech", who: "Subhash", w: 870, h: 261, cls: "h-11" },
  { src: hsbc, name: "HSBC", who: "Rishit", w: 316, h: 85, cls: "h-9" },
  { src: m2p, name: "M2P Fintech", who: "Rishit", w: 97, h: 97, cls: "h-12" },
];

const TrackRecordSection = () => (
  <section className="bg-white pt-24 md:pt-36">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:col-span-7">
          What our founders delivered before CollabUp
        </h2>
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground lg:col-span-4 lg:col-start-9">
          CollabUp is a young firm, so we show you our own record. These results come from the founders' earlier roles, not
          from CollabUp clients.
        </p>
      </Reveal>
    </div>

    <div className="mt-14 grid md:mt-20 lg:grid-cols-12">
      {results.map((r) => (
        <div key={r.figure} className={`py-14 pr-6 md:py-20 ${r.tone} ${r.span}`}>
          <Reveal>
            <p className="text-lg font-semibold">Founder result, earlier role</p>
            <p className="mt-6 text-[clamp(6rem,14vw,13rem)] font-semibold leading-[0.82] tracking-[-0.065em]">{r.figure}</p>
            <p className="mt-8 max-w-[22ch] text-2xl font-semibold leading-snug tracking-tight md:text-[1.75rem] md:leading-snug">
              {r.label}
            </p>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed">{r.detail}</p>
          </Reveal>
        </div>
      ))}
    </div>

    <div className="container mx-auto grid gap-8 px-6 py-14 lg:grid-cols-12 lg:items-center">
      <h3 className="text-xl font-semibold tracking-tight lg:col-span-3">Where our founders have worked</h3>
      <ul className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:col-span-9">
        {employers.map((e) => (
          <li key={e.name}>
            <div className="flex h-12 items-center">
              <img src={e.src} alt={e.name} width={e.w} height={e.h} loading="lazy" className={`w-auto grayscale ${e.cls}`} />
            </div>
            <p className="mt-3 text-[15px] text-muted-foreground">{e.who}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TrackRecordSection;
