import Crop from "./Crop";
import Reveal from "./Reveal";
import walking from "@/assets/site/founders-walking.webp";
import award from "@/assets/site/founders-award.webp";
import trophy from "@/assets/site/award-trophy.webp";
import paytm from "@/assets/site/founders-paytm-hackathon.webp";

const honours = [
  { title: "Blend AI for Good 2.0", result: "Third place", year: "2026", who: "Both founders" },
  { title: "IEEE Hacksagon", result: "Winners", year: "2025", who: "Both founders" },
  { title: "BuildShip Agentic AI Hackathon", result: "Winner", year: "", who: "Rishit" },
];

const captionClass = "mt-3 text-[15px] leading-snug text-muted-foreground";

const FieldSection = () => (
  <section className="bg-background py-24 md:py-36">
    <div className="container mx-auto px-6">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 className="max-w-[13ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            We test our work in public.
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            Competitions and industry events keep our judgement current. We enter, we build against the clock and we compare
            notes with people solving the same problems.
          </p>
          <ul className="mt-12 lg:max-w-md">
            {honours.map((h) => (
              <li key={h.title} className="border-t border-ink/20 py-5">
                <p className="text-xl font-semibold tracking-tight">{h.title}</p>
                <p className="mt-1 text-[15px] text-muted-foreground">
                  <span className="font-semibold text-ember">{h.result}</span>
                  {h.year && `, ${h.year}`}. {h.who}.
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <figure>
            <Crop
              src={award}
              alt="Two men in event T-shirts hold up a trophy behind a photo frame at Blend AI for Good 2.0"
              size={[1067, 1600]}
              region={[60, 222, 960, 745]}
              className="grade-warm rounded-md"
            />
            <figcaption className={captionClass}>Third place at Blend AI for Good 2.0, 2026</figcaption>
          </figure>
        </Reveal>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-14 lg:grid-cols-12 lg:gap-x-8">
        <figure className="lg:col-span-3">
          <Crop
            src={trophy}
            alt="A hand holds the AI for Good 2.0 trophy, marked 3, Winner 2026"
            size={[900, 1600]}
            region={[0, 160, 900, 1200]}
            className="duo rounded-md"
          />
          <figcaption className={captionClass}>The AI for Good 2.0 trophy</figcaption>
        </figure>
        <figure className="lg:col-span-3">
          <Crop
            src={paytm}
            alt="Subhash Bishnoi, left, and Rishit Rastogi, right, beside a Paytm AI Hackathon banner in a marble lobby"
            size={[1204, 1600]}
            region={[150, 340, 945, 1260]}
            className="grade-warm rounded-md"
          />
          <figcaption className={captionClass}>Taking part in the Paytm AI hackathon</figcaption>
        </figure>
        <figure className="col-span-2 flex flex-col lg:col-span-6">
          <div className="relative aspect-[3/2] overflow-hidden rounded-md lg:aspect-auto lg:flex-1">
            <img
              src={walking}
              alt="Two men in black T-shirts, seen from behind, walk through a busy, high-ceilinged venue"
              width={1204}
              height={1600}
              loading="lazy"
              className="grade-warm absolute inset-0 h-full w-full object-cover object-[50%_80%]"
            />
          </div>
          <figcaption className={captionClass}>On the way to the next session</figcaption>
        </figure>
      </div>
    </div>
  </section>
);

export default FieldSection;
