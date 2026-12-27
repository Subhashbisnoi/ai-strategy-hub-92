import Crop from "@/components/home/Crop";
import Reveal from "@/components/home/Reveal";
import terrace from "@/assets/site/founders-terrace.webp";

const habits = [
  {
    title: "We will tell you when AI is the wrong tool.",
    detail: "If a rule, a report or a process change would fix it, we say so on the first call.",
  },
  {
    title: "You talk to the person doing the work.",
    detail: "Questions go straight to Subhash or Rishit. There is no account manager to pass them on.",
  },
  {
    title: "We look at what could break it first.",
    detail: "Data quality, access and security come before model choice, because that is where projects stall.",
  },
  {
    title: "You see it running, not described.",
    detail: "We show progress in working software, on your data, so you can judge it for yourself.",
  },
  {
    title: "Your people keep the final say.",
    detail: "We agree with you which actions need a person's approval, and build those stops into the system.",
  },
  {
    title: "You can run it without us.",
    detail: "We document the system and train your team. Staying on to operate it is your choice.",
  },
];

const WorkingWithUs = () => (
  <section className="bg-plum py-24 text-white md:py-36">
    <div className="container mx-auto px-6">
      <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 className="max-w-[13ch] text-[clamp(2.5rem,5vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] lg:col-span-6">
          What we are like to work with
        </h2>
        <Crop
          src={terrace}
          alt="Two men smile at the camera from a brick-walled terrace, with a laptop open beside them"
          size={[1200, 730]}
          region={[0, 0, 1200, 730]}
          className="rounded-lg lg:col-span-6"
        />
      </Reveal>
      <ul className="mt-14 grid gap-x-8 md:mt-20 md:grid-cols-2 lg:gap-x-16">
        {habits.map((h) => (
          <li key={h.title} className="border-t border-white/25 py-8 md:py-10">
            <Reveal>
              <h3 className="text-balance max-w-[20ch] text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.03em] md:text-[2rem]">
                {h.title}
              </h3>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-[#E9D5E1]">{h.detail}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WorkingWithUs;
