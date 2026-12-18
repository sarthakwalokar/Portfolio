import React from "react";
import { motion } from "framer-motion";
import { ABOUT_STATS } from "../data/portfolioData";
import "./AboutMe.css";

export const AboutMe: React.FC = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow">ABOUT ME</span>
            <h2 className="section-heading">
              Building with <span className="serif-italic">curiosity</span>, creating with purpose.
            </h2>
            <p className="about-p">
              I’m Sarthak Walokar, a developer passionate about building modern web applications and
              exploring new technologies. I work with Java, frontend technologies, and databases to
              turn ideas into functional projects.
            </p>
            <p className="about-p">
              I enjoy solving problems, learning through hands-on projects, and continuously
              improving my development skills.
            </p>
            <div className="about-signature">Sarthak Walokar</div>
          </motion.div>

          <div className="stats-grid">
            {ABOUT_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <div
                  className="stat-accent-bar"
                  style={{
                    backgroundColor: stat.color,
                    boxShadow: `0 0 14px ${stat.color}88`,
                  }}
                />
                <div>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  {stat.sublabel && <div className="stat-sublabel">{stat.sublabel}</div>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
