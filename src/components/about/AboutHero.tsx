import Reveal from "@/components/home/Reveal";
import black from "@/assets/site/terrace-portrait-black.webp";
import yellow from "@/assets/site/terrace-portrait-yellow.webp";

const AboutHero = () => (
  <section className="bg-background pt-16">
    <div className="container mx-auto px-6 pb-20 pt-12 md:pb-28 md:pt-20">
      <h1 className="text-[clamp(2.4rem,7.6vw,7.5rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
        <span className="block">Two founders. </span>
        <span className="block">No layers in between.</span>
      </h1>
      <div className="mt-10 grid gap-10 md:mt-16 lg:grid-cols-12 lg:gap-8">
        <figure className="lg:order-2 lg:col-span-8">
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            <img
              src={black}
              alt="A smiling man in a dark polo shirt on an office terrace"
              width={740}
              height={740}
              className="aspect-square w-full rounded-lg object-cover"
            />
            <img
              src={yellow}
              alt="A man in a yellow polo shirt looks out from the same office terrace"
              width={540}
              height={540}
              className="aspect-square w-full rounded-lg object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-muted-foreground">On the terrace</figcaption>
        </figure>
        <Reveal className="flex flex-col justify-between gap-10 lg:order-1 lg:col-span-4 lg:pr-6">
          <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">
            CollabUp is Subhash Bishnoi and Rishit Rastogi. One leads engineering, the other leads strategy and operations,
            and both of us stay on your project until it runs.
          </p>
          <p className="border-t border-ink/20 pt-5 text-[17px] leading-relaxed text-muted-foreground">
            We are IIIT alumni. We work from Delhi and Hyderabad.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default AboutHero;
