import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolioData";
import "./Experience.css";

export const Experience: React.FC = () => {
  return (
    <section className="experience-section" aria-label="My Journey">
      <div className="container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="experience-header-left">
            <span className="eyebrow">MY JOURNEY</span>
            <h2 className="section-heading">
              A journey of <span className="serif-italic">learning &amp; building.</span>
            </h2>
          </div>
          <p className="experience-header-right">
            From learning programming fundamentals to building practical web applications, every step
            has helped me grow as a developer.
          </p>
        </motion.div>

        <motion.div
          className="experience-box"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
        >
          {EXPERIENCES.map((exp) => (
            <div key={`${exp.role}-${exp.period}`} className="experience-row">
              <div className="exp-monogram">{exp.monogram}</div>

              <div className="exp-main">
                <div className="exp-role-line">
                  <span className="exp-role">{exp.role}</span>
                  {exp.current && (
                    <span className="exp-current-badge">
                      <span>• Current</span>
                    </span>
                  )}
                </div>
                <div className="exp-company">{exp.companyLine}</div>
                <p className="exp-desc">{exp.description}</p>
                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="exp-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="exp-dates">
                <span className="exp-period">{exp.period}</span>
                <span className="exp-duration">{exp.duration}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
