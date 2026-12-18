import React from "react";
import { motion } from "framer-motion";
import { TOOLS } from "../data/portfolioData";
import { SocialIcon } from "./Icons";
import "./Tools.css";

export const Tools: React.FC = () => {
  return (
    <section className="tools-section" aria-label="Tech Stack">
      <div className="container">
        <div className="tools-header">
          <div className="eyebrow tools-label">TECH STACK</div>
          <h2 className="section-heading tools-heading">
            Technologies I work <span className="serif-italic">with.</span>
          </h2>
        </div>

        <motion.div
          className="tools-list"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45 }}
        >
          {TOOLS.map((tool) => (
            <div key={tool.name} className="tool-pill">
              {tool.icon === "github-inline" ? (
                <SocialIcon name="GitHub" />
              ) : (
                <img
                  src={tool.icon}
                  alt={`${tool.name} logo`}
                  className="tool-brand-logo"
                  loading="lazy"
                />
              )}
              <span>{tool.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
