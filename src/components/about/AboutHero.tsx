import black from "@/assets/site/terrace-portrait-black.webp";
import yellow from "@/assets/site/terrace-portrait-yellow.webp";

const AboutHero = () => (
  <section className="bg-background pt-16">
    <div className="container mx-auto grid gap-8 px-6 pb-16 pt-9 md:pb-24 md:pt-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-5">
        <h1 className="text-[clamp(2.3rem,4.4vw,4.25rem)] font-semibold leading-none tracking-[-0.04em]">
          <span className="block">Two founders. </span>
          <span className="block text-balance">No layers in between.</span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed md:mt-8 md:text-xl md:leading-relaxed">
          CollabUp is Subhash Bishnoi and Rishit Rastogi. One leads engineering, the other leads strategy and
          operations, and both of us stay on your project until it runs.
        </p>
        <p className="mt-6 border-t border-ink/20 pt-5 text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
          We are IIIT alumni. We work from Delhi and Hyderabad.
        </p>
      </div>
      <figure className="lg:col-span-7 lg:pl-6">
        <div className="grid grid-cols-2 gap-3 md:gap-4">
          <img
            src={black}
            alt="A smiling man in a dark polo shirt stands beside a laptop on an office terrace"
            width={740}
            height={740}
            className="aspect-[4/5] w-full rounded-lg object-cover"
          />
          <img
            src={yellow}
            alt="A man in a yellow polo shirt looks out from the same office terrace"
            width={740}
            height={740}
            className="aspect-[4/5] w-full rounded-lg object-cover"
          />
        </div>
        <figcaption className="mt-3 text-sm text-muted-foreground">Working from an office terrace</figcaption>
      </figure>
    </div>
  </section>
);

export default AboutHero;
