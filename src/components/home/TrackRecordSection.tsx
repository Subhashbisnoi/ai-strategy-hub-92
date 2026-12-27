import Reveal from "./Reveal";
import award from "@/assets/site/award-true.webp";
import oneBuy from "@/assets/1BUY.png";
import tnq from "@/assets/TNQTech.png";
import hsbc from "@/assets/hsbc.svg";
import m2p from "@/assets/M2P.png";

const results = [
  {
    figure: "$2M+",
    label: "saved in procurement costs at 1Buy.AI",
    detail: "Subhash built the AI supply chain systems behind this result.",
  },
  {
    figure: "60%",
    label: "less document processing time at TNQ Tech",
    detail: "Subhash automated the enterprise document workflows.",
  },
];

const employers = [
  { src: oneBuy, name: "1Buy.AI", who: "Subhash", w: 285, h: 84, cls: "h-7" },
  { src: tnq, name: "TNQ Tech", who: "Subhash", w: 870, h: 261, cls: "h-10" },
  { src: hsbc, name: "HSBC", who: "Rishit", w: 316, h: 85, cls: "h-8" },
  { src: m2p, name: "M2P Fintech", who: "Rishit", w: 97, h: 97, cls: "h-11" },
];

const honours = [
  { title: "Blend AI for Good 2.0", result: "Third place, 2026", who: "Both founders" },
  { title: "IEEE Hacksagon", result: "Winners, 2025", who: "Both founders" },
  { title: "BuildShip Agentic AI Hackathon", result: "Winner", who: "Rishit" },
];

const TrackRecordSection = () => (
  <section className="bg-ink py-12 text-white md:py-28">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-4 lg:grid-cols-12 lg:gap-8">
        <h2 className="heading-display lg:col-span-6">Results from our founders' earlier roles</h2>
        <p className="max-w-xl text-[17px] leading-relaxed text-ink-muted md:text-lg md:leading-relaxed lg:col-span-6">
          CollabUp is a young firm, so we show you our own record. These results come from the founders' earlier roles,
          not from CollabUp clients.
        </p>
      </Reveal>

      <dl className="mt-7 grid gap-x-8 md:mt-14 lg:grid-cols-2">
        {results.map((r) => (
          <div
            key={r.figure}
            className="grid grid-cols-[5.75rem_1fr] items-start gap-x-4 border-t border-white/25 py-5 md:py-7 md:grid-cols-[10rem_1fr]"
          >
            <dt className="text-[2rem] font-semibold leading-none tracking-[-0.04em] text-saffron md:text-[3.25rem]">
              {r.figure}
            </dt>
            <dd>
              <p className="text-lg font-semibold leading-snug tracking-tight md:text-xl">{r.label}</p>
              <p className="mt-2 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-ink-muted">
                {r.detail} Founder result, earlier role.
              </p>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-3 rounded-lg bg-white p-5 text-ink md:p-8">
        <h3 className="text-base font-semibold tracking-normal">Where our founders have worked</h3>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 md:grid-cols-4">
          {employers.map((e) => (
            <li key={e.name}>
              <div className="flex h-11 items-center">
                <img
                  src={e.src}
                  alt={e.name}
                  width={e.w}
                  height={e.h}
                  loading="lazy"
                  className={`w-auto grayscale ${e.cls}`}
                />
              </div>
              <p className="mt-1 text-[15px] text-muted-foreground">{e.who}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-9 grid gap-6 md:mt-20 lg:grid-cols-12 lg:items-center lg:gap-8">
        <figure className="lg:col-span-5">
          <img
            src={award}
            alt="Two men in event T-shirts hold up the third-place trophy at Blend AI for Good 2.0"
            width={1200}
            height={914}
            loading="lazy"
            className="w-full rounded-lg"
          />
          <figcaption className="mt-3 text-sm text-ink-muted">Third place at Blend AI for Good 2.0, 2026</figcaption>
        </figure>
        <div className="lg:col-span-6 lg:col-start-7">
          <h3 className="heading-quiet">Competition results</h3>
          <ul className="mt-3 md:mt-6">
            {honours.map((h) => (
              <li key={h.title} className="border-t border-white/25 py-3 md:py-4">
                <p className="text-[17px] md:text-lg font-semibold tracking-tight">{h.title}</p>
                <p className="mt-0.5 text-base text-ink-muted">
                  {h.result}. {h.who}.
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default TrackRecordSection;
