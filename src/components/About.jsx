import React from 'react';
import { Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './About.css';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="about-section" aria-label="About Me">
      <div className="about-ambient-lights" aria-hidden="true">
        <div className="about-orb orb-left" />
        <div className="about-orb orb-right" />
      </div>

      <div className="about-container">
        {/* Section Heading */}
        <div className="about-header">
          <div className="about-badge">
            <Sparkles className="badge-icon" size={14} />
            <span>{about.badge || 'GET TO KNOW ME'}</span>
          </div>
          <h2 className="about-title">
            About <span className="title-gradient">Me</span>
          </h2>
          <div className="about-title-bar" aria-hidden="true" />
        </div>

        {/* Focused Bio Card */}
        <div className="about-bio-wrapper">
          <div className="about-bio-card">
            {about.tag && (
              <div className="bio-tag-wrapper">
                <span className="bio-tag">{about.tag}</span>
                <span className="bio-status-dot" aria-hidden="true" />
              </div>
            )}

            <div className="bio-paragraphs">
              {about.paragraphs.map((p, idx) => (
                <p key={idx} className="bio-paragraph">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
