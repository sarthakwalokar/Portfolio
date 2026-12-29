import React from "react";
import { Code2, Layers, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import "./Mindset.css";

interface Pillar {
  number: string;
  label: string;
  title: string;
  description: string;
  accent: "purple" | "amber" | "dual";
  icon: React.ReactNode;
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    label: "CODE",
    title: "Write with clarity.",
    description: "Focus on clean, structured and maintainable code.",
    accent: "purple",
    icon: <Code2 size={18} strokeWidth={1.8} />,
  },
  {
    number: "02",
    label: "CREATE",
    title: "Build with purpose.",
    description: "Turn ideas and real-world problems into practical applications.",
    accent: "amber",
    icon: <Layers size={18} strokeWidth={1.8} />,
  },
  {
    number: "03",
    label: "EVOLVE",
    title: "Keep improving.",
    description: "Learn continuously, experiment and refine existing skills.",
    accent: "dual",
    icon: <Sparkles size={18} strokeWidth={1.8} />,
  },
];

export const Mindset: React.FC = () => {
  return (
    <section aria-label="Developer Mindset" className="mindset-section">
      <div className="container">
        <motion.div
          className="mindset-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="mindset-heading">
            Code. Create. <span className="serif-italic">Evolve.</span>
          </h2>
          <p className="mindset-subtitle">
            A developer&apos;s mindset, beyond the code.
          </p>
        </motion.div>

        <div className="mindset-grid">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.label}
              className="mindset-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="mindset-card-top">
                <div className={`mindset-icon mindset-icon--${pillar.accent}`}>
                  {pillar.icon}
                </div>
                <span className="mindset-label">
                  {pillar.number} · {pillar.label}
                </span>
              </div>

              <h3 className="mindset-card-title">{pillar.title}</h3>
              <p className="mindset-card-desc">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
