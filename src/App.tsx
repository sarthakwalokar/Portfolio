import React, { useEffect, useState } from "react";
import { PROJECTS } from "./data/portfolioData";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Mindset } from "./components/Mindset";
import { SelectedWork } from "./components/SelectedWork";
import { AboutMe } from "./components/AboutMe";
import { Services } from "./components/Services";
import { Process } from "./components/Process";
import { Experience } from "./components/Experience";
import { Tools } from "./components/Tools";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CaseStudyPage } from "./components/CaseStudyPage";
import { Preloader } from "./components/Preloader";

function getSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export const App: React.FC = () => {
  const [slug, setSlug] = useState<string | null>(() =>
    getSlugFromPath(window.location.pathname)
  );
  const [activeSection, setActiveSection] = useState<string>("top");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setSlug(getSlugFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Scroll-spy for active navbar section on home page
  useEffect(() => {
    if (slug) {
      setActiveSection("work");
      return;
    }

    const sectionIds = ["top", "work", "about", "services", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [slug]);

  const navigateToSection = (hash: string) => {
    const targetId = hash.replace("#", "");
    if (slug) {
      window.history.pushState({}, "", "/");
      setSlug(null);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 50);
      });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else if (targetId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openProject = (projectSlug: string) => {
    window.history.pushState({}, "", `/work/${projectSlug}`);
    setSlug(projectSlug);
  };

  const backHome = () => {
    window.history.pushState({}, "", "/");
    setSlug(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeProject = slug ? PROJECTS.find((p) => p.slug === slug) : undefined;

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}

      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-orb ambient-orb--purple" />
        <div className="ambient-orb ambient-orb--cyan" />
        <div className="ambient-orb ambient-orb--pink" />
      </div>

      <div className="page-wrapper">
        <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

        {activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onBackHome={backHome}
            onSelectProject={openProject}
            onStartConversation={() => navigateToSection("#contact")}
          />
        ) : (
          <main>
            <Hero onNavigate={navigateToSection} />
            <Mindset />
            <SelectedWork onSelectProject={openProject} />
            <AboutMe />
            <Services />
            <Process />
            <Experience />
            <Tools />
            <Contact />
          </main>
        )}

        <Footer onBackToTop={() => navigateToSection("#top")} />
      </div>
    </>
  );
};

export default App;
