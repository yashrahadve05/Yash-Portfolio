import { useState } from "react";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeading, SocialLinks } from "@/components/PortfolioUI";
export function Contact() {
  const [fields, setFields] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  async function submit(event) {
    event.preventDefault();
    if (status.type === "sending") return;
    if (!key) {
      setStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please use the email link to get in touch.",
      });
      return;
    }
    setStatus({ type: "sending", message: "Sending your message…" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ access_key: key, ...fields }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || !result.success)
        throw new Error(
          "Could not send your message. Please try again, or email me directly.",
        );
      setStatus({
        type: "success",
        message: "Message sent successfully. Thanks for reaching out!",
      });
      setFields({ name: "", email: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message:
          "Could not send your message. Please try again, or email me directly.",
      });
    }
  }
  return (
    <section id="contact" className="section wrap">
      <SectionHeading
        eyebrow="Get in touch"
        title="Let’s build something great."
        id="contact-title"
      />
      <div className="contact-grid">
        <form
          className="contact-form panel"
          onSubmit={submit}
          aria-labelledby="contact-title"
          aria-busy={status.type === "sending"}
        >
          {[
            ["name", "Name", "Your name"],
            ["email", "Email", "you@example.com"],
            [
              "message",
              "Message",
              "Tell me about your project or opportunity…",
            ],
          ].map(([name, label, placeholder]) => (
            <div className="form-field" key={name}>
              <label htmlFor={`contact-${name}`}>
                {label} <span aria-hidden="true">*</span>
              </label>
              {name === "message" ? (
                <textarea
                  id={`contact-${name}`}
                  name={name}
                  required
                  maxLength={5000}
                  rows={5}
                  placeholder={placeholder}
                  value={fields[name]}
                  disabled={status.type === "sending"}
                  onChange={(e) => {
                    setFields({ ...fields, [name]: e.target.value });
                    setStatus({ type: "idle", message: "" });
                  }}
                />
              ) : (
                <input
                  id={`contact-${name}`}
                  name={name}
                  type={name === "email" ? "email" : "text"}
                  autoComplete={name}
                  required
                  maxLength={name === "name" ? 100 : 254}
                  placeholder={placeholder}
                  value={fields[name]}
                  disabled={status.type === "sending"}
                  onChange={(e) => {
                    setFields({ ...fields, [name]: e.target.value });
                    setStatus({ type: "idle", message: "" });
                  }}
                />
              )}
            </div>
          ))}
          <button
            className="button"
            type="submit"
            disabled={status.type === "sending"}
          >
            {status.type === "sending" ? "Sending…" : "Send message"}
            <ArrowRight size={16} />
          </button>
          <p
            className={`form-status ${status.type}`}
            role={status.type === "error" ? "alert" : "status"}
          >
            {status.message}
          </p>
        </form>
        <aside className="contact-details">
          <p className="eyebrow">Contact</p>
          <a href={`mailto:${portfolioData.personalInfo.email}`}>
            <Mail size={18} />
            {portfolioData.personalInfo.email}
          </a>
          <a
            href={`tel:${portfolioData.personalInfo.phone.replace(/\s/g, "")}`}
          >
            <Phone size={18} />
            {portfolioData.personalInfo.phone}
          </a>
          <p>
            <MapPin size={18} />
            {portfolioData.personalInfo.location}
          </p>
          <p className="eyebrow">Available for</p>
          <ul>
            <li>Full-Stack Development</li>
            <li>Software Engineering</li>
            <li>AI Product Collaboration</li>
          </ul>
          <SocialLinks />
        </aside>
      </div>
    </section>
  );
}
