import { Link } from "react-router-dom";
import logo from "@/assets/logo_v1.png";

const services = [
  "Fractional AI Office",
  "AI Agents & Automation",
  "Data Foundations",
  "AI Platform Engineering",
  "AI Search Visibility",
  "India AI Pods",
];

const company = [
  { label: "How we work", href: "/#how-we-work" },
  { label: "Founders", href: "/#founders" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
];

const linkClass = "inline-block py-1 text-[15px] text-ink-muted transition-colors hover:text-white";

const Footer = () => (
  <footer className="bg-ink text-white">
    <div className="container mx-auto px-6 pb-8 pt-16 md:pt-20">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Link to="/" aria-label="CollabUp home" className="inline-flex items-center gap-3 rounded-sm">
            {/* The logo's wordmark is navy, so on aubergine only the mark is shown. */}
            <span aria-hidden="true" className="block h-12 w-[46px] overflow-hidden">
              <img
                src={logo}
                alt=""
                width={724}
                height={344}
                loading="lazy"
                className="h-12 w-auto max-w-none"
                style={{ clipPath: "polygon(0 0, 45.2% 0, 45.2% 39%, 33% 43.5%, 33% 67%, 36.4% 71%, 36.4% 100%, 0 100%)" }}
              />
            </span>
            <span className="text-2xl font-bold tracking-tight">CollabUp</span>
          </Link>
          <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink-muted">
            An AI consulting and execution firm. We set the strategy, build the systems and run them alongside your team.
          </p>
          <address className="mt-8 text-[15px] not-italic leading-relaxed text-ink-muted">
            <a
              href="mailto:collabup4@gmail.com"
              className="font-semibold text-white underline decoration-ember-bright decoration-2 underline-offset-4 hover:text-ember-bright"
            >
              collabup4@gmail.com
            </a>
            <span className="mt-2 block">Delhi and Hyderabad, India</span>
          </address>
        </div>

        <nav aria-label="Services" className="md:col-span-3 md:col-start-7">
          <h2 className="mb-3 text-[15px] font-semibold tracking-normal">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s}>
                <Link to="/#services" className={linkClass}>
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company" className="md:col-span-3">
          <h2 className="mb-3 text-[15px] font-semibold tracking-normal">Company</h2>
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

      <p className="mt-16 border-t border-white/15 pt-6 text-sm text-ink-muted">
        &copy; {new Date().getFullYear()} CollabUp. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
