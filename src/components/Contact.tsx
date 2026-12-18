import React, { useState } from "react";
import { Mail, ChevronDown, ArrowUpRight, CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import { SocialIcon } from "./Icons";
import "./Contact.css";

const RECIPIENT_EMAIL = "sarthakwalokar@gmail.com";
const BUDGET_RANGES = ["$10k – $25k", "$25k – $50k", "$50k – $100k", "$100k+"];
const SOCIALS = [
  { name: "GitHub", url: "https://github.com/sarthakwalokar" },
  { name: "LinkedIn", url: "https://linkedin.com/in/sarthak-walokar" },
  { name: "Instagram", url: "https://instagram.com/sarthakwalokar" },
];

export const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [budget, setBudget] = useState("");
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !budget || !trimmedMessage) {
      setError("Please fill in your name, email, project budget, and message.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const subject = `New Portfolio Contact - ${trimmedName}`;
    const body = [
      `Name: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Project Budget: ${budget}`,
      `Message: ${trimmedMessage}`,
    ].join("\n");

    const generatedMailto = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setMailtoHref(generatedMailto);

    try {
      const link = document.createElement("a");
      link.href = generatedMailto;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSubmitted(true);
    } catch {
      setError(
        `Could not open your email app automatically. Please email ${RECIPIENT_EMAIL} directly.`
      );
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <div className="contact-glow-top" />
          <div className="contact-glow-bottom" />

          <div className="contact-grid">
            <div className="contact-left">
              <span className="eyebrow">CONTACT</span>
              <h2 className="section-heading">
                Let’s build something <span className="serif-italic">great</span> together.
              </h2>
              <p className="contact-sub">
                Tell me a little about your project and timeline. I reply to every message within
                two working days.
              </p>

              <a
                href={`mailto:${RECIPIENT_EMAIL}`}
                className="contact-email-pill"
              >
                <Mail size={16} />
                <span>{RECIPIENT_EMAIL}</span>
              </a>

              <div className="social-row">
                {SOCIALS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="social-circle-btn"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                ))}
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="Jane Cooper"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="jane@company.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <span className="form-label">Project budget</span>
                <button
                  type="button"
                  className="form-select-btn"
                  onClick={() => setBudgetOpen((prev) => !prev)}
                  aria-expanded={budgetOpen}
                >
                  <span className={budget ? "" : "form-select-placeholder"}>
                    {budget || "Select a range"}
                  </span>
                  <ChevronDown size={16} style={{ opacity: 0.6 }} />
                </button>

                {budgetOpen && (
                  <div className="budget-dropdown" role="listbox">
                    {BUDGET_RANGES.map((range) => (
                      <button
                        key={range}
                        type="button"
                        className={`budget-option ${
                          budget === range ? "budget-option--selected" : ""
                        }`}
                        onClick={() => {
                          setBudget(range);
                          setBudgetOpen(false);
                          setError("");
                        }}
                      >
                        {range}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Tell me about your project
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Goals, timeline, links..."
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              {error && (
                <div className="form-error-banner" role="alert">
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div className="form-success-banner">
                  <CheckCircle2 size={18} />
                  <span>
                    Opening your email app. If it didn’t open,{" "}
                    <a href={mailtoHref} className="form-fallback-link">
                      click here
                    </a>{" "}
                    or email <strong>{RECIPIENT_EMAIL}</strong> directly.
                  </span>
                </div>
              )}

              <button type="submit" className="pill-btn pill-btn--primary contact-submit-btn">
                <span>Send Message</span>
                <ArrowUpRight size={16} strokeWidth={2.2} />
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
