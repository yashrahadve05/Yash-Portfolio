import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "@/components/themeContext";
const links = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Experience", "experience"],
];
export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  const menuButton = useRef(null),
    location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location]);
  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  useEffect(() => {
    if (location.pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const [, id] of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [location.pathname]);
  const current = (id) =>
    location.pathname === "/"
      ? active === id
      : id === "projects" && location.pathname === "/projects";
  return (
    <header className="site-header">
      <nav className="nav-pill wrap" aria-label="Primary navigation">
        <Link className="wordmark" to="/#home" aria-label="Yash home">
          Yash.
        </Link>
        <div className="desktop-nav">
          {links.map(([label, id]) => (
            <Link
              key={id}
              to={`/#${id}`}
              aria-current={current(id) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link className="button nav-contact" to="/#contact">
            Contact
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav wrap"
          aria-label="Mobile navigation"
        >
          {[...links, ["Contact", "contact"]].map(([label, id]) => (
            <Link key={id} to={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
