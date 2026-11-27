import React from 'react';
import { 
  Cloud, 
  Code2, 
  Layers, 
  Database, 
  Sparkles, 
  CheckCircle2 
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const getCategoryIcon = (category) => {
  if (category.toLowerCase().includes('salesforce')) return Cloud;
  if (category.toLowerCase().includes('language')) return Code2;
  if (category.toLowerCase().includes('stack') || category.toLowerCase().includes('web')) return Layers;
  return Database;
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="skills-section" aria-label="Technical Skills">
      {/* Ambient background lighting */}
      <div className="skills-ambient-lights" aria-hidden="true">
        <div className="skills-orb orb-left" />
        <div className="skills-orb orb-right" />
      </div>

      <div className="skills-container">
        {/* Section Header */}
        <div className="skills-header">
          <div className="skills-badge">
            <Sparkles className="badge-icon" size={14} />
            <span>EXPERTISE & TECH STACK</span>
          </div>
          <h2 className="skills-title">
            Technical <span className="title-gradient">Skills</span>
          </h2>
          <div className="skills-title-bar" aria-hidden="true" />
          <p className="skills-subtitle">
            A comprehensive overview of my technical capabilities across Salesforce, Full Stack development, and software engineering.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="skills-grid">
          {skills.map((categoryGroup, index) => {
            const Icon = getCategoryIcon(categoryGroup.category);
            return (
              <div 
                key={categoryGroup.category} 
                className="skill-category-card"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {/* Category Header */}
                <div className="category-card-top">
                  <div className="category-icon-box">
                    <Icon size={24} className="category-icon" />
                  </div>
                  <span className="category-badge">{categoryGroup.badge}</span>
                </div>

                <div className="category-info">
                  <h3 className="category-name">{categoryGroup.category}</h3>
                  <p className="category-desc">{categoryGroup.description}</p>
                </div>

                {/* Skills Item Pills */}
                <div className="skills-pill-list">
                  {categoryGroup.items.map((skill) => (
                    <div key={skill.name} className="skill-pill">
                      <CheckCircle2 size={15} className="skill-check-icon" />
                      <span className="skill-name">{skill.name}</span>
                      {skill.level && (
                        <span className="skill-level-tag">{skill.level}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
