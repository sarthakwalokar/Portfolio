import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { GlassOrb3D } from "./GlassOrb3D";
import "./Hero.css";

interface HeroProps {
  onNavigate: (hash: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-text-col"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="availability-pill">
              <span className="status-dot" />
              <span>Available for entry-level opportunities</span>
            </div>

            <h1 className="hero-h1">
              Crafting clean, <span className="serif-italic">responsive</span> web experiences.
            </h1>

            <p className="hero-subtitle">
              I’m Sarthak Walokar, a developer passionate about frontend and backend development. I
              enjoy building modern, user-friendly websites and web applications using HTML, CSS,
              JavaScript, and Java, while continuously exploring new technologies.
            </p>

            <div className="hero-actions">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate("#work");
                }}
                className="pill-btn pill-btn--primary"
              >
                <span className="cta-label-desktop">View selected work</span>
                <span className="cta-label-mobile">View work</span>
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </a>

              <a
                href="/Sarthak_Walokar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--glass"
              >
                <span>Download CV</span>
                <ArrowUpRight size={15} strokeWidth={2} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-orb-col"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-bg-typography" aria-hidden="true">
              <span>BUILDING</span>
              <span>DIGITAL</span>
              <span>EXPERIENCES</span>
            </div>

            <div className="hero-orb-stage">
              <GlassOrb3D />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
