import React from "react";
import { Server, Globe, Database, Webhook } from "lucide-react";
import { motion } from "framer-motion";
import { SERVICES } from "../data/portfolioData";
import "./Services.css";

const renderServiceIcon = (type: "backend" | "web" | "database" | "api") => {
  switch (type) {
    case "backend":
      return <Server size={22} strokeWidth={1.8} />;
    case "web":
      return <Globe size={22} strokeWidth={1.8} />;
    case "database":
      return <Database size={22} strokeWidth={1.8} />;
    case "api":
      return <Webhook size={22} strokeWidth={1.8} />;
  }
};

export const Services: React.FC = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="services-header-left">
            <span className="eyebrow">SERVICES</span>
            <h2 className="section-heading">
              What I can <span className="serif-italic">bring</span> to your team.
            </h2>
          </div>
          <p className="services-header-right">
            I enjoy building practical web applications, developing backend systems, and turning ideas
            into functional digital experiences.
          </p>
        </motion.div>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div className="service-icon-box">
                <div
                  className="service-icon-glow"
                  style={{
                    background: service.glowColors[0],
                    top: -6,
                    left: -4,
                  }}
                />
                <div
                  className="service-icon-glow"
                  style={{
                    background: service.glowColors[1],
                    bottom: -6,
                    right: -4,
                  }}
                />
                <span style={{ position: "relative", zIndex: 1 }}>
                  {renderServiceIcon(service.iconType)}
                </span>
              </div>

              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
