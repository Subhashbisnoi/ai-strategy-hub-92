import Crop from "@/components/home/Crop";
import Reveal from "@/components/home/Reveal";
import convocation from "@/assets/site/founders-convocation.webp";

const OriginSection = () => (
  <section className="bg-ink py-24 text-white md:py-36">
    <div className="container mx-auto grid gap-14 px-6 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-7">
        <h2 className="max-w-[14ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          We kept seeing the same gap
        </h2>
        <div className="mt-10 max-w-[38rem] space-y-6 text-lg leading-relaxed text-ink-muted md:text-xl md:leading-relaxed">
          <p>
            Companies knew AI could change how they work. They had the strategy deck, and often a demo that looked
            impressive. Then real data arrived, and the demo broke.
          </p>
          <p>
            We had been on the other side of that. In our earlier jobs we built AI that had to work inside procurement,
            publishing and financial services, with real data and people relying on the answer.
          </p>
          <p className="text-balance text-2xl font-semibold leading-snug tracking-tight text-white md:text-[2rem] md:leading-snug">
            So we started a firm where the people who advise you are the people who build it.
          </p>
        </div>
      </Reveal>
      <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
        <figure>
          <Crop
            src={convocation}
            alt="Two men in cream kurtas and maroon stoles stand together on a stage, holding a degree folder"
            size={[1204, 1600]}
            region={[200, 500, 840, 1050]}
            className="rounded-lg"
          />
          <figcaption className="mt-3 text-sm text-ink-muted">Graduation day, at the institute's 14th convocation</figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
);

export default OriginSection;
