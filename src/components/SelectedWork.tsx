import React, { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Image as ImageIcon } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { PROJECTS, ProjectItem } from "../data/portfolioData";
import "./SelectedWork.css";

interface SelectedWorkProps {
  onSelectProject: (slug: string) => void;
}

interface ProjectCardProps {
  project: ProjectItem;
  idx: number;
  hiddenOnDesktop: boolean;
  onSelectProject: (slug: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  idx,
  hiddenOnDesktop,
  onSelectProject,
}) => {
  const cardRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [6.5, -6.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-6.5, 6.5]);

  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(480px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.12), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.article
      ref={cardRef}
      className="project-card"
      style={{
        display: hiddenOnDesktop ? "none" : undefined,
        transformPerspective: 1000,
        rotateX,
        rotateY,
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelectProject(project.slug)}
    >
      <motion.div className="project-card-glare" style={{ background: glareBg }} aria-hidden="true" />

      <div className="project-thumb-wrap">
        {project.thumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            className="project-thumb-img"
            loading="lazy"
          />
        ) : (
          <div className="project-placeholder" aria-label={`${project.title} image placeholder`}>
            <div className="project-placeholder-icon">
              <ImageIcon size={28} strokeWidth={1.6} />
            </div>
            <span className="project-placeholder-label">Image Placeholder</span>
          </div>
        )}
        <div className="project-thumb-top">
          <div className="project-logo-badge">{project.title.charAt(0)}</div>
          <div className="project-thumb-pills">
            {project.status && (
              <span className="project-status-pill">• {project.status}</span>
            )}
            <span className="project-year-pill">{project.year}</span>
          </div>
        </div>
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
        </div>
        <h3 className="project-title">{project.title}</h3>
        <div className="project-tagline">{project.tagline}</div>
        <p className="project-desc">{project.description}</p>

        <div className="project-footer">
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
          <span className="project-arrow-btn" aria-label={`View ${project.title}`}>
            <ArrowUpRight size={17} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onSelectProject }) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="work" className="work-section">
      <div className="container">
        <motion.div
          className="work-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">SELECTED WORK</span>
          <h2 className="section-heading">
            Projects I’ve <span className="serif-italic">built.</span>
          </h2>
          <p className="work-subtitle">
            A collection of web applications and practical software projects focused on solving
            real-world problems through thoughtful design, development, and technology.
          </p>
        </motion.div>

        <div className="work-grid no-scrollbar">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              idx={idx}
              hiddenOnDesktop={!showAll && idx >= 4}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>

        <div className="work-mobile-hint">Swipe to explore all projects</div>

        {PROJECTS.length > 4 && (
          <div className="work-toggle-row">
            <button
              type="button"
              className="pill-btn pill-btn--glass"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <span>{showAll ? "Show fewer projects" : "Show more projects"}</span>
              {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
