import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SocialLinks } from "@/components/PortfolioUI";
import { portfolioData } from "@/data/portfolio";
import { projectCatalog } from "@/data/projectCatalog";
export function Footer() {
  return (
    <footer className="site-footer wrap">
      <div className="footer-invitation">
        <p className="eyebrow">Yash Kumar Rahadve · Full-stack developer</p>
        <h2>
          Let’s build
          <br />
          <span>something useful.</span>
        </h2>
        <a
          className="footer-email"
          href={`mailto:${portfolioData.personalInfo.email}`}
        >
          {portfolioData.personalInfo.email}
          <ArrowUpRight size={15} />
        </a>
        <p className="footer-location">{portfolioData.personalInfo.location}</p>
      </div>
      <div className="footer-columns">
        <div>
          <p className="eyebrow">Selected work</p>
          {projectCatalog.slice(0, 3).map((p) => (
            <Link
              className="footer-project"
              key={p.id}
              to={`/projects?project=${p.id}`}
            >
              <span>
                <strong>{p.name}</strong>
                <small>
                  {p.id === 1
                    ? "AI-powered résumé builder"
                    : p.id === 2
                      ? "AI-powered coding practice"
                      : "Stock market analysis"}
                </small>
              </span>
              <ArrowUpRight size={15} />
            </Link>
          ))}
        </div>
        <div>
          <p className="eyebrow">Navigate</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            {[
              ["Home", "/#home"],
              ["Projects", "/projects"],
              ["About", "/#about"],
              ["Experience", "/#experience"],
              ["Contact", "/#contact"],
            ].map(([label, href]) => (
              <Link key={label} to={href}>
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <p className="eyebrow">Follow</p>
          <SocialLinks labels />
        </div>
      </div>
      <div className="footer-bottom">
        <Link className="wordmark" to="/#home">
          Yash.
        </Link>
        <p>
          Designed & engineered by Yash Kumar Rahadve ·{" "}
          {new Date().getFullYear()}
        </p>
        <p>All rights reserved</p>
      </div>
    </footer>
  );
}
