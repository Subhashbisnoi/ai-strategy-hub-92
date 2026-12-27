import { Check } from "lucide-react";

/* Small HTML diagrams for the service cards. All are illustrative and labelled so. */

const captionOnDark = "mt-2.5 text-sm text-ink-muted";
const captionOnLight = "mt-2.5 text-sm text-ink-soft";

const roadmap = [
  { project: "Match supplier invoices to orders", why: "High value, low risk", call: "Start now" },
  { project: "Sort incoming customer email", why: "Medium value, low risk", call: "Next quarter" },
  { project: "Review supplier contracts", why: "High value, high risk", call: "Controls first" },
  { project: "Forecast regional demand", why: "Data is not ready", call: "Do not build" },
];

export const SampleRoadmap = () => (
  <figure>
    <ol className="overflow-hidden rounded-md bg-white text-ink">
      {roadmap.map((r, i) => (
        <li
          key={r.project}
          className={`grid grid-cols-[1.25rem_1fr_auto] items-baseline gap-x-3 border-t border-line px-4 py-2.5 first:border-t-0 md:px-6 md:py-4 ${
            i === 0 ? "bg-saffron" : ""
          }`}
        >
          <span className="font-semibold tabular-nums">{i + 1}</span>
          <span>
            <span className="block text-base font-semibold leading-snug md:text-[17px]">{r.project}</span>
            <span className={`block text-sm ${i === 0 ? "text-ink" : "text-muted-foreground"}`}>{r.why}</span>
          </span>
          <span className="whitespace-nowrap text-sm font-semibold md:text-[15px]">{r.call}</span>
        </li>
      ))}
    </ol>
    <figcaption className="mt-3 text-sm text-[#E9D5E1]">Example of a ranked roadmap, for illustration</figcaption>
  </figure>
);

export const AgentFlow = () => (
  <figure>
    <ol className="space-y-px overflow-hidden rounded-md text-[15px] font-medium">
      <li className="bg-white/[0.12] px-4 py-2 md:py-2.5">Supplier invoice arrives</li>
      <li className="bg-white/[0.12] px-4 py-2 md:py-2.5">Agent matches it to the order</li>
      <li className="bg-white/[0.12] px-4 py-2 md:py-2.5">Mismatch found and explained</li>
      <li className="flex items-center justify-between gap-3 bg-white px-4 py-2 md:py-2.5 font-semibold text-ink">
        Finance lead approves
        <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
      </li>
    </ol>
    <figcaption className={captionOnDark}>Example workflow in finance</figcaption>
  </figure>
);

export const DataLayers = () => (
  <figure className="text-[15px] font-medium">
    <div className="grid grid-cols-2 gap-1.5">
      {["ERP", "CRM", "Documents", "Email"].map((s) => (
        <span key={s} className="rounded-md border border-white/40 px-3 py-2">
          {s}
        </span>
      ))}
    </div>
    <p className="mt-1.5 rounded-md bg-white px-4 py-3.5 text-base md:py-5 md:text-[17px] font-semibold leading-snug text-ink">
      One governed layer your AI can query
    </p>
    <figcaption className={captionOnDark}>Illustration of a shared data layer</figcaption>
  </figure>
);

export const PlatformStack = () => (
  <figure>
    <ul className="space-y-1 text-[15px] font-medium">
      {[
        ["Your applications", "w-full bg-white/[0.12]"],
        ["APIs and integrations", "w-[94%] bg-white/[0.12]"],
        ["The model", "w-[88%] bg-white font-semibold text-ink"],
        ["Evaluation and monitoring", "w-[82%] bg-white/[0.12]"],
        ["Cloud infrastructure", "w-[76%] bg-white/[0.12]"],
      ].map(([label, cls]) => (
        <li key={label} className={`ml-auto rounded-md px-3.5 py-1.5 md:py-2 ${cls}`}>
          {label}
        </li>
      ))}
    </ul>
    <figcaption className={captionOnDark}>The model is one layer of five</figcaption>
  </figure>
);

export const SearchAnswer = () => (
  <figure>
    <p className="ml-auto w-fit max-w-[88%] rounded-lg rounded-br-none bg-ink px-4 py-3 text-[15px] leading-snug text-white">
      Which suppliers should we shortlist for this?
    </p>
    <div className="mt-2 rounded-lg rounded-tl-none bg-white p-4">
      <p className="text-base md:text-[17px] font-medium leading-snug md:leading-relaxed">
        Three are worth a call.{" "}
        <mark className="bg-plum box-decoration-clone px-1 font-semibold text-white">Your company</mark> is often cited
        for its work in regulated industries.
      </p>
      <p className="mt-3 border-t border-ink/15 pt-3 text-sm">
        <span className="text-muted-foreground">Source: </span>
        <span className="font-semibold">yourcompany.com</span>
      </p>
    </div>
    <figcaption className={captionOnLight}>Illustration of an AI answer that cites you</figcaption>
  </figure>
);

export const PodGrowth = () => (
  <figure>
    <div className="flex items-end gap-3 min-[360px]:gap-7">
      {[
        { label: "Your pod", n: 6, cols: "grid-cols-2" },
        { label: "Your capability centre", n: 21, cols: "grid-cols-7" },
      ].map((g) => (
        <div key={g.label}>
          <div aria-hidden="true" className={`grid w-max gap-1.5 ${g.cols}`}>
            {Array.from({ length: g.n }, (_, i) => (
              <span
                key={i}
                className={`h-5 w-5 rounded-full xl:h-6 xl:w-6 ${g.n === 6 || i % 7 < 2 ? "bg-plum" : "bg-plum/30"}`}
              />
            ))}
          </div>
          <p className="mt-3 whitespace-nowrap text-[15px] font-semibold leading-snug">{g.label}</p>
        </div>
      ))}
    </div>
    <figcaption className={captionOnLight}>Illustration of a pod growing over time</figcaption>
  </figure>
);
