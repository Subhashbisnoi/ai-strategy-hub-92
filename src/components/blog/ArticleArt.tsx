/**
 * Typographic artwork for each article. It repeats what the article says in words,
 * so every version is hidden from assistive technology.
 */
const PaybackArt = () => (
  <div className="flex h-full flex-col justify-between bg-plum p-6 text-white sm:p-9">
    <p className="text-[15px] text-[#E9D5E1]">One system, two business cases</p>
    <div className="grid grid-cols-[auto_auto] items-end justify-between gap-x-6">
      <div>
        <p className="text-[clamp(3.5rem,8vw,7rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-[#E9D5E1]">8</p>
        <p className="mt-4 text-[15px] leading-snug sm:text-[17px]">
          months,
          <br />
          in the pitch
        </p>
      </div>
      <div>
        <p className="text-[clamp(7.5rem,26vw,23rem)] lg:text-[clamp(14rem,25vw,23rem)] font-semibold leading-[0.78] tracking-[-0.075em] text-saffron">25</p>
        <p className="mt-4 text-[15px] leading-snug sm:text-[17px]">
          months, once adoption, running
          <br className="hidden sm:block" /> cost and errors are counted
        </p>
      </div>
    </div>
    <p className="text-[15px] text-[#E9D5E1]">Hypothetical figures from the worked example</p>
  </div>
);

const gates = ["Owner", "Data", "Standard", "Approval", "Running cost"];

const PilotsArt = () => (
  <div className="flex h-full flex-col justify-between bg-saffron p-6 text-ink sm:p-9">
    <p className="text-[15px] font-medium">Pilot</p>
    <ol className="border-t-2 border-ink">
      {gates.map((gate, index) => (
        <li
          key={gate}
          className="flex items-baseline justify-between border-b-2 border-ink py-[0.24em] text-[clamp(1.5rem,2.6vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.035em]"
          style={{ paddingLeft: `${index * 9}%` }}
        >
          {gate}
        </li>
      ))}
    </ol>
    <p className="text-right text-[15px] font-medium">Production</p>
  </div>
);

const AiSearchArt = () => (
  <div className="flex h-full items-end bg-ember text-white">
    <div className="flex h-full w-full flex-col justify-between p-6 sm:p-9">
      <p className="text-[15px] font-medium">The answer, which no one controls</p>
      <div className="flex h-[80%] w-[90%] flex-col justify-between rounded-tr-lg bg-ember-deep p-5 sm:p-7 -mb-6 -ml-6 sm:-mb-9 sm:-ml-9">
        <p className="text-[15px] font-medium">What others publish, which you can influence</p>
        <div className="-mb-5 -ml-5 flex h-[64%] w-[84%] items-end rounded-tr-lg bg-ink p-5 sm:-mb-7 sm:-ml-7 sm:p-7">
          <p className="text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Your own pages, which you control
          </p>
        </div>
      </div>
    </div>
  </div>
);

const art: Record<string, () => JSX.Element> = {
  "will-this-ai-project-pay-back": PaybackArt,
  "why-ai-pilots-stall": PilotsArt,
  "geo-and-aeo-for-b2b": AiSearchArt,
};

/** Fills its parent, which sets the height. Articles without artwork get a plain plum panel. */
const ArticleArt = ({ slug }: { slug: string }) => {
  const Art = art[slug];
  return (
    <div aria-hidden="true" className="h-full w-full select-none">
      {Art ? <Art /> : <div className="h-full bg-plum" />}
    </div>
  );
};

export default ArticleArt;
