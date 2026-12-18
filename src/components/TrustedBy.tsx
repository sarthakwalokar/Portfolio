import React from "react";
import { TRUSTED_COMPANIES } from "../data/portfolioData";
import { CompanyMark } from "./Icons";
import "./TrustedBy.css";

export const TrustedBy: React.FC = () => {
  const repeated = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];

  return (
    <section className="trusted-section" aria-label="Trusted by teams">
      <div className="container">
        <div className="eyebrow trusted-label">TRUSTED BY TEAMS AT</div>
        <div className="trusted-bar marquee-wrapper">
          <div className="marquee-track">
            {repeated.map((company, idx) => (
              <div key={`${company}-${idx}`} className="trusted-item">
                <CompanyMark index={idx % TRUSTED_COMPANIES.length} />
                <span>{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
