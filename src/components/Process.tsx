import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "../data/portfolioData";
import "./Process.css";

export const Process: React.FC = () => {
  return (
    <section className="process-section" aria-label="Process">
      <div className="container">
        <motion.div
          className="process-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">PROCESS</span>
          <h2 className="section-heading">A simple, honest way of working.</h2>
        </motion.div>

        <div className="process-track-wrap">
          <div className="process-line" />
          <div className="process-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                className="process-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div className="process-node-row">
                  <span className="process-num">{step.number}</span>
                  <span className="process-node-dot" />
                </div>
                <h3 className="process-title">{step.title}</h3>
                <p className="process-desc">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
