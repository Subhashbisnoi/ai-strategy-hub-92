import Crop from "@/components/home/Crop";
import Reveal from "@/components/home/Reveal";
import convocation from "@/assets/site/founders-convocation.webp";

const OriginSection = () => (
  <section className="bg-ink py-12 text-white md:py-28">
    <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-12 lg:items-center lg:gap-8">
      <Reveal className="lg:col-span-7">
        <h2 className="heading-display">Why we started CollabUp</h2>
        <div className="mt-6 max-w-[38rem] space-y-5 text-lg leading-relaxed text-ink-muted md:mt-8">
          <p>
            Many companies know AI could change how they work. They have the strategy deck, and often a demo that looks
            impressive. The difficulty starts when it meets real data.
          </p>
          <p>
            In our earlier jobs we built AI that had to work inside procurement, publishing and financial services, with
            real data and people relying on the answer.
          </p>
          <p className="text-white">
            We started a firm where the people who advise you are also the people who build it.
          </p>
        </div>
      </Reveal>
      <Reveal className="lg:col-span-4 lg:col-start-9">
        <figure>
          <Crop
            src={convocation}
            alt="Two men in cream kurtas and maroon stoles stand together on a stage, holding a degree folder"
            size={[1204, 1600]}
            region={[330, 560, 640, 700]}
            className="rounded-lg"
          />
          <figcaption className="mt-3 text-sm text-ink-muted">At the institute's 14th convocation</figcaption>
        </figure>
      </Reveal>
    </div>
  </section>
);

export default OriginSection;
