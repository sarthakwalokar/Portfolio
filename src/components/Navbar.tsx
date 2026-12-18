import React, { useState } from "react";
import { Home, Briefcase, User, LayoutGrid, Mail, ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import "./Navbar.css";

interface NavbarProps {
  activeSection: string;
  onNavigate: (hash: string) => void;
}

const NAV_ITEMS = [
  { id: "top", label: "Home", href: "#top", icon: Home },
  { id: "work", label: "Work", href: "#work", icon: Briefcase },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "services", label: "Services", href: "#services", icon: LayoutGrid },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <>
      <header className="navbar-outer">
        <nav className="navbar-pill" aria-label="Primary navigation">
          <a
            href="#top"
            className="navbar-brand"
            onClick={(e) => handleLinkClick(e, "#top")}
          >
            SARTHAK
          </a>

          <div className="navbar-links">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`nav-link ${isActive ? "nav-link--active" : ""}`}
                >
                  <Icon size={14} strokeWidth={1.8} />
                  <span>{item.label}</span>
                  {isActive && <span className="nav-link-indicator" />}
                </a>
              );
            })}
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "#contact")}
            className="pill-btn pill-btn--primary navbar-cta"
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </a>

          <button
            type="button"
            className="navbar-hamburger"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              className="mobile-menu-card"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`mobile-nav-item ${isActive ? "mobile-nav-item--active" : ""}`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </a>
                );
              })}
              <div style={{ paddingTop: 8 }}>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  className="pill-btn pill-btn--primary"
                  style={{ width: "100%" }}
                >
                  <span>Let’s talk</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
