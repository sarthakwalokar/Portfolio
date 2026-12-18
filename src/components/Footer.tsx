import React from "react";
import { ArrowUp } from "lucide-react";
import { DoubleStarIcon } from "./Icons";
import "./Footer.css";

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  const chunks = [0, 1, 2, 3];

  return (
    <footer className="footer-section">
      <div className="footer-marquee-outer" aria-hidden="true">
        <div className="footer-marquee-track">
          {chunks.map((idx) => (
            <div key={idx} className="footer-marquee-item">
              <span className="footer-marquee-name">Sarthak Walokar</span>
              <DoubleStarIcon />
              <span className="footer-marquee-role">web application developer</span>
              <DoubleStarIcon />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="footer-bottom-bar">
          <p className="footer-copy">© 2026 Sarthak Walokar. Built with care.</p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onBackToTop();
            }}
            className="pill-btn pill-btn--glass footer-back-top"
          >
            <span>Back to top</span>
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};
