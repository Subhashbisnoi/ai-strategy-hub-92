import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Wordmark from "./Wordmark";

// Links with a hash point at landing-page sections; Index.tsx handles the scroll,
// so they also work when clicked from another page.
const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#how-we-work", label: "How we work" },
  { href: "/#founders", label: "Founders" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, key } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [key]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-2 z-[60] -translate-y-24 rounded-md bg-ink px-5 py-3 text-base font-semibold text-white focus:translate-y-0"
      >
        Skip to main content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-background transition-[border-color,box-shadow] duration-300 ${
          scrolled ? "border-line shadow-[0_8px_30px_-20px_rgba(42,15,38,0.35)]" : "border-transparent"
        }`}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link to="/" aria-label="CollabUp home" className="flex h-11 items-center rounded-sm text-ink">
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`rounded-sm px-3.5 py-3 text-[15px] font-medium underline-offset-[6px] transition-colors hover:text-ember ${
                  pathname === link.href ? "text-ember underline decoration-2" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/contact"
            className="hidden h-11 items-center rounded-md bg-ink px-5 text-[15px] font-semibold text-white transition-colors hover:bg-ember-deep lg:inline-flex"
          >
            Talk to the founders
          </Link>

          <button
            type="button"
            className="-mr-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="border-t border-line bg-background px-6 pb-6 pt-2 lg:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`block border-b border-line py-3.5 text-xl font-semibold tracking-tight ${
                  pathname === link.href ? "text-ember" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="mt-5 flex h-12 items-center justify-center rounded-md bg-ember text-base font-semibold text-white"
            >
              Talk to the founders
            </Link>
          </nav>
        )}
      </header>
    </>
  );
};

export default Navbar;
