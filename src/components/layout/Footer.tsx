import { Link } from "react-router-dom";
import { CONTACT_EMAIL } from "@/data/contact";
import { SERVICES } from "@/data/services";
import Wordmark from "./Wordmark";

const company = [
  { label: "How we work", href: "/#how-we-work" },
  { label: "Founders", href: "/#founders" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

const linkClass =
  "flex min-h-11 items-center text-[15px] leading-snug lg:min-h-9 text-ink-muted transition-colors hover:text-white";

const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="container mx-auto px-6 pb-6 pt-10 md:pt-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <Link to="/" aria-label="CollabUp home" className="inline-flex h-12 items-center rounded-sm">
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
            An AI consulting and execution firm. We set the strategy, build the systems and run them alongside your
            team.
          </p>
          <address className="mt-3 text-[15px] not-italic leading-relaxed text-ink-muted">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-ember-bright decoration-2 underline-offset-4 hover:text-ember-bright"
            >
              {CONTACT_EMAIL}
            </a>
            <span className="block">Delhi and Hyderabad, India</span>
          </address>
        </div>

        <nav aria-label="Services" className="md:col-span-3 md:col-start-7">
          <h2 className="mb-1 text-[15px] font-semibold tracking-normal">Services</h2>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link to="/#services" className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-3">
          <h2 className="mb-1 text-[15px] font-semibold tracking-normal">Company</h2>
          <ul>
            {company.map((l) => (
              <li key={l.label}>
                <Link to={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://www.linkedin.com/company/collabuplive"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <p className="mt-7 border-t md:mt-14 border-white/15 pt-6 text-sm text-ink-muted">
        &copy; {new Date().getFullYear()} CollabUp. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
