import React from 'react';
import './Hero.css';
import profilePhoto from '../assets/profile.jpg';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { hero } = portfolioData;

  return (
    <section id="home" className="hero-section" aria-label="Home">
      {/* Dynamic Ambient Background Lights */}
      <div className="hero-ambient-lights" aria-hidden="true">
        <div className="ambient-orb orb-blue" />
        <div className="ambient-orb orb-purple" />
        <div className="ambient-mesh-grid" />
      </div>

      <div className="hero-container">
        {/* Split Grid: Left Content, Right Full Photo */}
        <div className="hero-split-grid">
          
          {/* LEFT SIDE: Name & Roles with Blinking Neon Effect */}
          <div className="hero-left-content">
            <div className="hero-status-badge">
              <span className="status-blink-dot" aria-hidden="true" />
              <span className="status-badge-text">AVAILABLE FOR ROLES</span>
            </div>

            <h1 className="hero-name-left">
              <span className="name-left-text">{hero.name}</span>
            </h1>

            {/* Roles with Blinking Neon Animation */}
            <div className="hero-roles-box">
              <div className="blinking-role-badge badge-fullstack">
                <span className="blinking-dot blue-blink" aria-hidden="true" />
                <span className="role-text-blink">Full Stack Developer</span>
              </div>

              <div className="blinking-role-badge badge-salesforce">
                <span className="blinking-dot purple-blink" aria-hidden="true" />
                <span className="role-text-blink">Salesforce Developer</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Full Photo Display with Rotating Glowing Frame */}
          <div className="hero-right-visual">
            <div className="full-photo-wrapper">
              {/* Outer Rotating & Pulsing Gradient Rings */}
              <div className="photo-outer-glow" aria-hidden="true" />
              <div className="photo-pulse-aura" aria-hidden="true" />
              
              {/* Full Portrait Frame */}
              <div className="full-photo-frame">
                <img
                  src={profilePhoto}
                  alt={`${hero.name} - Full Stack Developer & Salesforce Developer`}
                  className="hero-full-photo"
                  loading="eager"
                />
                <div className="photo-corner-accent top-left" aria-hidden="true" />
                <div className="photo-corner-accent bottom-right" aria-hidden="true" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
