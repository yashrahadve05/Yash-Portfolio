import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { href: "/", label: "Home", section: null },
  { href: "/#about", label: "About", section: "about" },
  { href: "/#projects", label: "Projects", section: "projects" },
  { href: "/#experience", label: "Experience", section: "experience" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);

    if (location.pathname !== "/") return undefined;

    const sections = navLinks
      .filter((link) => link.section)
      .map((link) => document.getElementById(link.section))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
        else if (window.scrollY < 120) setActiveSection("home");
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));

    if (location.hash) {
      const id = location.hash.slice(1);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
    }

    return () => observer.disconnect();
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleNavClick = (link) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") return;

    if (link.section) {
      document.getElementById(link.section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
    }
  };

  const handleContactClick = () => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      window.location.assign("/#contact");
      return;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const isCurrent = (link) => {
    if (location.pathname !== "/") return false;
    return link.section ? activeSection === link.section : activeSection === "home";
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-0.5 md:py-2 transition-all duration-500 sm:px-6 ${
          isScrolled || isMobileMenuOpen
            ? "border-white/10 bg-[#101518]/90 shadow-sm shadow-black/20 backdrop-blur-xl"
            : "border-white/8 bg-[#101518]/65 backdrop-blur-md"
        }`}
      >
        <Link
          to="/"
          onClick={() => handleNavClick(navLinks[0])}
          className="inline-flex min-h-11 items-center font-heading text-xl leading-none md:min-h-8 font-bold tracking-[-0.07em] text-foreground transition-colors hover:text-primary"
          aria-label="Yash Kumar home"
        >
          Yash<span className="text-primary">.</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => handleNavClick(link)}
              aria-current={isCurrent(link) ? "page" : undefined}
              className={`relative inline-flex min-h-8 items-center rounded-md px-3 py-1 text-sm font-medium transition-colors duration-300 ${
                isCurrent(link) ? "text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-0.5 h-px origin-left bg-primary transition-transform duration-300 ${
                  isCurrent(link) ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          ))}
        </div>

        <div className="hidden md:flex">
          <button
            type="button"
            onClick={handleContactClick}
            className="group inline-flex cursor-pointer items-center min-h-8 gap-1.5 rounded-md bg-foreground px-3 py-1 text-sm font-semibold text-background transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            Let&apos;s talk
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-navigation"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        inert={isMobileMenuOpen ? undefined : ""}
        className={`mx-auto max-w-6xl overflow-hidden transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "mt-2 max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-white/10 bg-[#101518]/95 p-3 shadow-sm shadow-black/20 backdrop-blur-xl">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => handleNavClick(link)}
                className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isCurrent(link) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={handleContactClick}
            className="mt-2 flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-foreground px-3 py-2 text-sm font-semibold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Let&apos;s talk <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </header>
  );
};
