import Reveal from "@/components/home/Reveal";

const habits = [
  {
    title: "We will tell you when AI is the wrong tool",
    detail: "If a rule, a report or a process change would fix it, we say so on the first call.",
  },
  {
    title: "You talk to the person doing the work",
    detail: "Questions go straight to Subhash or Rishit. There is no account manager to pass them on.",
  },
  {
    title: "We look at what could break it first",
    detail: "Data quality, access and security come before model choice, because that is where projects stall.",
  },
  {
    title: "You see it running",
    detail: "We show progress in working software, on your data, so you can judge it for yourself.",
  },
  {
    title: "Your people keep the final say",
    detail: "We agree with you which actions need a person's approval, and build those stops into the system.",
  },
  {
    title: "You can run it without us",
    detail: "We document the system and train your team. Staying on to operate it is your choice.",
  },
];

const WorkingWithUs = () => (
  <section className="bg-background py-12 md:py-28">
    <div className="container mx-auto px-6">
      <Reveal>
        <h2 className="heading-display">What we are like to work with</h2>
      </Reveal>
      <ul className="mt-8 grid gap-x-10 md:mt-12 md:grid-cols-2 lg:grid-cols-3">
        {habits.map((h) => (
          <li key={h.title} className="border-t border-ink/20 py-6 md:py-8">
            <h3 className="text-xl font-semibold leading-snug tracking-tight md:text-[1.375rem]">{h.title}</h3>
            <p className="mt-2 max-w-md text-base leading-relaxed md:text-[17px] md:leading-relaxed text-muted-foreground">
              {h.detail}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default WorkingWithUs;
