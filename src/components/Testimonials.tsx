import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "../data/portfolioData";
import "./Testimonials.css";

export const Testimonials: React.FC = () => {
  const repeated = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="testimonials-section" aria-label="Testimonials">
      <div className="container">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">KIND WORDS</span>
          <h2 className="section-heading">
            What clients <span className="serif-italic">say</span>.
          </h2>
        </motion.div>
      </div>

      <div className="testimonials-marquee-outer">
        <div className="testimonials-track">
          {repeated.map((item, idx) => (
            <div key={`${item.name}-${idx}`} className="testimonial-card">
              <div>
                <div className="testimonial-top">
                  <span className="testimonial-quote-mark">“</span>
                  <div className="testimonial-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star key={starIdx} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                </div>
                <p className="testimonial-text">{item.quote}</p>
              </div>

              <div className="testimonial-author">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="testimonial-avatar"
                  loading="lazy"
                />
                <div>
                  <div className="testimonial-name">{item.name}</div>
                  <div className="testimonial-role">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
