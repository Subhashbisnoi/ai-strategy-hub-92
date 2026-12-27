import { Check } from "lucide-react";

/* Small HTML diagrams for the service cards. All are illustrative and labelled so. */

export const AgentFlow = () => (
  <figure>
    <ol className="space-y-px overflow-hidden rounded-md text-[15px] font-medium">
      <li className="bg-ember-deep px-4 py-3">Supplier invoice arrives</li>
      <li className="bg-ember-deep px-4 py-3">Agent matches it to the order</li>
      <li className="bg-ember-deep px-4 py-3">Mismatch found and explained</li>
      <li className="flex items-center justify-between gap-3 bg-white px-4 py-3 font-semibold text-ember-deep transition-transform duration-500 ease-out motion-safe:group-hover:translate-x-1.5">
        Finance lead approves
        <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </li>
    </ol>
    <figcaption className="mt-3 text-sm text-white">Example workflow in finance</figcaption>
  </figure>
);

export const DataLayers = () => (
  <figure className="text-[15px] font-semibold">
    <div className="grid grid-cols-2 gap-1.5">
      {["ERP", "CRM", "Documents", "Email"].map((s) => (
        <span key={s} className="rounded-md border-2 border-ink/70 px-3 py-2.5">
          {s}
        </span>
      ))}
    </div>
    <div className="mt-1.5 rounded-md bg-ink px-4 py-6 text-lg text-white transition-[padding] duration-500 ease-out motion-safe:group-hover:pt-8">
      One governed layer your AI can query
    </div>
  </figure>
);

export const PlatformStack = () => (
  <figure className="flex h-full flex-col">
    <ul className="flex flex-1 flex-col gap-1.5 text-base font-medium">
      {[
        ["Your applications", "w-full bg-white/10"],
        ["APIs and integrations", "w-[94%] bg-white/[0.16]"],
        ["The model", "w-[88%] bg-saffron text-ink font-semibold"],
        ["Evaluation", "w-[82%] bg-white/[0.16]"],
        ["Monitoring", "w-[76%] bg-white/[0.16]"],
        ["Cloud infrastructure", "w-[70%] bg-white/10"],
      ].map(([label, cls]) => (
        <li
          key={label}
          className={`ml-auto flex flex-1 items-end rounded-md px-4 py-3 transition-[width] duration-500 ease-out motion-safe:group-hover:w-full ${cls}`}
        >
          {label}
        </li>
      ))}
    </ul>
    <figcaption className="mt-3 text-sm text-ink-muted">The model is one layer of six</figcaption>
  </figure>
);

export const SearchAnswer = () => (
  <figure className="flex h-full flex-col bg-mist p-7 ring-1 ring-inset ring-ink/15 md:p-9">
    <p className="ml-auto max-w-[88%] rounded-lg rounded-br-none bg-ink px-5 py-4 text-[17px] leading-relaxed text-white">
      Which suppliers should we shortlist for this?
    </p>
    <div className="mt-3 flex flex-1 flex-col justify-between gap-8 rounded-lg rounded-tl-none bg-white p-5 md:p-6">
      <p className="text-[1.4rem] font-medium leading-relaxed tracking-tight">
        Three are worth a call. <mark className="bg-saffron box-decoration-clone px-1 font-semibold text-ink">Your company</mark>{" "}
        is often cited for its work in regulated industries.
      </p>
      <p className="border-t border-ink/15 pt-4 text-[15px]">
        <span className="block text-muted-foreground">Source</span>
        <span className="font-semibold text-ember">yourcompany.com</span>
      </p>
    </div>
    <figcaption className="mt-4 text-sm text-muted-foreground">Illustration of an AI answer that cites you</figcaption>
  </figure>
);

export const PodGrowth = () => (
  <figure className="flex gap-8 xl:gap-10">
    {[
      { label: "Your pod", n: 6, cols: "grid-cols-2" },
      { label: "Your capability centre", n: 21, cols: "grid-cols-7" },
    ].map((g) => (
      <div key={g.label}>
        <div aria-hidden="true" className={`grid w-max gap-1.5 xl:gap-2 ${g.cols}`}>
          {Array.from({ length: g.n }, (_, i) => (
            <span
              key={i}
              className={`h-5 w-5 rounded-full xl:h-7 xl:w-7 ${
                g.n === 6 || i % 7 < 2 ? "bg-ember" : "bg-plum/25 transition-colors duration-500 group-hover:bg-plum"
              }`}
            />
          ))}
        </div>
        <p className="mt-4 whitespace-nowrap text-[15px] font-semibold leading-snug">{g.label}</p>
      </div>
    ))}
  </figure>
);
