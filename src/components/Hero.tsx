import React, { useRef } from "react";
import { ArrowUpRight, Rocket, GraduationCap } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HERO_PORTRAIT } from "../data/portfolioData";
import "./Hero.css";

interface HeroProps {
  onNavigate: (hash: string) => void;
}

interface TiltBadgeProps {
  className: string;
  initialX: number;
  delay: number;
  children: React.ReactNode;
}

const TiltBadge: React.FC<TiltBadgeProps> = ({ className, initialX, delay, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 280, damping: 22, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [10, -10]);
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        transformPerspective: 800,
        rotateX,
        rotateY,
      }}
      initial={{ opacity: 0, x: initialX }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ y: -3, scale: 1.03 }}
      transition={{ duration: 0.6, delay }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
};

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
            className="hero-portrait-col"
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-portrait-frame">
              <div className="hero-portrait-inner">
                <img
                  src={HERO_PORTRAIT}
                  alt="Sarthak Walokar portrait"
                  className="hero-portrait-img"
                />
              </div>

              <TiltBadge
                className="floating-badge floating-badge--projects"
                initialX={-16}
                delay={0.35}
              >
                <div className="floating-badge-icon floating-badge-icon--purple">
                  <Rocket size={16} />
                </div>
                <div>
                  <div className="floating-badge-title">4+ Projects</div>
                  <div className="floating-badge-sub">Built &amp; developed</div>
                </div>
              </TiltBadge>

              <TiltBadge
                className="floating-badge floating-badge--rating"
                initialX={16}
                delay={0.45}
              >
                <div className="floating-badge-icon floating-badge-icon--amber">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <div className="floating-badge-title">9.37 CGPA</div>
                  <div className="floating-badge-sub">BCA</div>
                </div>
              </TiltBadge>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
