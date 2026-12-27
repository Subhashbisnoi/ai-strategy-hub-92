import logo from "@/assets/logo_v1.png";

/** The logo's mark, clipped from the full file, with the name set in the current text colour. */
const Wordmark = () => (
  <span className="inline-flex items-center gap-2.5">
    <span aria-hidden="true" className="block h-11 w-[42px] shrink-0 overflow-hidden">
      <img
        src={logo}
        alt=""
        width={724}
        height={344}
        className="h-11 w-auto max-w-none"
        style={{ clipPath: "polygon(0 0, 45.2% 0, 45.2% 39%, 33% 43.5%, 33% 67%, 36.4% 71%, 36.4% 100%, 0 100%)" }}
      />
    </span>
    <span className="text-2xl font-bold tracking-tight">CollabUp</span>
  </span>
);

export default Wordmark;
