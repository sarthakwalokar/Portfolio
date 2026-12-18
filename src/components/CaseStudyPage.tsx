import React, { useEffect } from "react";
import { ArrowLeft, ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import "./CaseStudyPage.css";

interface CaseStudyPageProps {
  project: ProjectItem;
  onBackHome: () => void;
  onSelectProject: (slug: string) => void;
  onStartConversation: () => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onBackHome,
  onSelectProject,
  onStartConversation,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [project.slug]);

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <main className="case-page">
      <div className="container">
        <button type="button" className="case-back-btn" onClick={onBackHome}>
          <ArrowLeft size={15} />
          <span>All projects</span>
        </button>

        <motion.div
          className="case-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span className="eyebrow">{project.category}</span>
            {project.status && (
              <span className="project-status-pill">• {project.status}</span>
            )}
          </div>
          <h1 className="case-title">{project.title}</h1>
          <div className="case-tagline">{project.tagline}</div>

          <div className="case-meta-grid">
            <div className="case-meta-item">
              <span className="eyebrow">Client</span>
              <span className="case-meta-val">{project.client}</span>
            </div>
            <div className="case-meta-item">
              <span className="eyebrow">Role</span>
              <span className="case-meta-val">{project.role}</span>
            </div>
            <div className="case-meta-item">
              <span className="eyebrow">Timeline</span>
              <span className="case-meta-val">{project.timeline}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="case-hero-mockup"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          {project.thumbnail ? (
            <img src={project.thumbnail} alt={project.title} />
          ) : (
            <div className="case-img-placeholder">
              <ImageIcon size={32} strokeWidth={1.6} />
              <span>Image Placeholder</span>
            </div>
          )}
        </motion.div>

        <div className="case-metrics-grid">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="case-metric-card">
              <div className="case-metric-val">{metric.value}</div>
              <div className="case-metric-label">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="case-body-layout">
          <aside className="case-sidebar" aria-label="On this page">
            <span className="eyebrow">On this page</span>
            <a href="#overview" className="case-sidebar-link">
              Overview
            </a>
            <a href="#challenge" className="case-sidebar-link">
              The challenge
            </a>
            <a href="#approach" className="case-sidebar-link">
              The approach
            </a>
            <a href="#outcome" className="case-sidebar-link">
              The outcome
            </a>
            <a href="#screens" className="case-sidebar-link">
              Key screens
            </a>
          </aside>

          <div className="case-sections">
            <section id="overview" className="case-block">
              <h2 className="case-block-title">Overview</h2>
              <p className="case-block-text">{project.overview}</p>
            </section>

            <section id="challenge" className="case-block">
              <h2 className="case-block-title">The challenge</h2>
              <p className="case-block-text">{project.challenge}</p>
            </section>

            <section id="approach" className="case-block">
              <h2 className="case-block-title">The approach</h2>
              <p className="case-block-text">{project.approach}</p>
            </section>

            <section id="outcome" className="case-block">
              <h2 className="case-block-title">The outcome</h2>
              <p className="case-block-text">{project.outcome}</p>
            </section>

            <div className="case-quote-card">
              <p className="case-quote-text">“{project.quote.text}”</p>
              <div className="case-quote-author">
                <strong>{project.quote.author}</strong> — {project.quote.role}
              </div>
            </div>

            <section id="screens" className="case-block">
              <h2 className="case-block-title">Key screens</h2>
              <div className="case-screens-grid">
                {project.keyScreens.map((screen) => (
                  <div key={screen.title} className="case-screen-card">
                    {screen.image ? (
                      <img src={screen.image} alt={screen.title} loading="lazy" />
                    ) : (
                      <div className="case-img-placeholder">
                        <ImageIcon size={28} strokeWidth={1.6} />
                        <span>Image Placeholder</span>
                      </div>
                    )}
                    <div className="case-screen-meta">
                      <div className="case-screen-title">{screen.title}</div>
                      <div className="case-screen-caption">{screen.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div
          className="case-next-wrap"
          role="button"
          tabIndex={0}
          onClick={() => onSelectProject(nextProject.slug)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onSelectProject(nextProject.slug);
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <span className="eyebrow">NEXT PROJECT</span>
            <div className="project-title">{nextProject.title}</div>
            <div className="project-tagline" style={{ fontSize: 18 }}>
              {nextProject.tagline}
            </div>
          </div>
          <span className="project-arrow-btn">
            <ArrowUpRight size={18} />
          </span>
        </div>

        <div className="case-cta-banner">
          <button
            type="button"
            className="pill-btn pill-btn--primary"
            onClick={onStartConversation}
          >
            <span>Start a Conversation</span>
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </main>
  );
};
