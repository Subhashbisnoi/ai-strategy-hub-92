import { Link } from "react-router-dom";

const linkClass =
  "inline-flex min-h-11 items-center text-[17px] font-semibold underline decoration-ember decoration-2 underline-offset-[6px] hover:text-ember";

const NotFound = () => (
  <main id="main" className="container mx-auto flex min-h-[75vh] flex-col justify-center px-6 pb-20 pt-32">
    <h1 className="max-w-[14ch] text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
      There is no page at this address.
    </h1>
    <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
      It may have moved, or the link may be mistyped. These are the most useful places to go next.
    </p>
    <nav aria-label="Suggested pages" className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
      <Link to="/" className={linkClass}>Home</Link>
      <Link to="/#services" className={linkClass}>Services</Link>
      <Link to="/blog" className={linkClass}>Blog</Link>
      <Link to="/contact" className={linkClass}>Contact</Link>
    </nav>
  </main>
);

export default NotFound;
