import { ArrowUpRight, Code2, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
export function SectionHeading({ eyebrow, title, description, id, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}
export function Tags({ items }) {
  return (
    <ul className="tech-tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export const socialLinks = [
  {
    name: "GitHub",
    href: portfolioData.personalInfo.socials.github,
    Icon: Github,
  },
  {
    name: "LinkedIn",
    href: portfolioData.personalInfo.socials.linkedin,
    Icon: Linkedin,
  },
  { name: "X", href: portfolioData.personalInfo.socials.twitter },
  {
    name: "LeetCode",
    href: portfolioData.personalInfo.socials.leetcode,
    Icon: Code2,
  },
  {
    name: "Email",
    href: `mailto:${portfolioData.personalInfo.email}`,
    Icon: Mail,
  },
];
export function SocialLinks({ labels = false, email = true }) {
  return (
    <div className={`social-links ${labels ? "with-labels" : ""}`}>
      {socialLinks
        .filter((s) => email || s.name !== "Email")
        .map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            aria-label={name}
            target={name === "Email" ? undefined : "_blank"}
            rel="noreferrer"
          >
            <span className="social-icon">
              {Icon ? (
                <Icon size={19} aria-hidden="true" />
              ) : (
                <span className="x-mark" aria-hidden="true">
                  X
                </span>
              )}
            </span>
            {labels && <span className="social-label">{name}</span>}
          </a>
        ))}
    </div>
  );
}
export function ResourceLink({ href, children }) {
  return (
    <a
      className="button button-outline"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}
