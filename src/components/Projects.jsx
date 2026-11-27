import React from 'react';
import { 
  Sparkles,
  Layers,
  Brain,
  CheckCircle2,
  ExternalLink,
  Code2
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const GithubIcon = ({ size = 20 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const getProjectIcon = (title) => {
  if (title.toLowerCase().includes('emotion') || title.toLowerCase().includes('adaptive')) return Brain;
  return Layers;
};

export default function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="projects-section" aria-label="Projects">
      {/* Ambient background lighting */}
      <div className="projects-ambient-lights" aria-hidden="true">
        <div className="projects-orb orb-top" />
        <div className="projects-orb orb-bottom" />
      </div>

      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <div className="projects-badge">
            <Sparkles className="badge-icon" size={14} />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="projects-title">
            Key <span className="title-gradient">Projects</span>
          </h2>
          <div className="projects-title-bar" aria-hidden="true" />
          <p className="projects-subtitle">
            Detailed overview, architecture, and source code repositories for my featured engineering projects.
          </p>
        </div>

        {/* Detailed Projects Grid */}
        <div className="projects-showcase-grid">
          {projects.map((project, index) => {
            const IconComponent = getProjectIcon(project.title);
            return (
              <article 
                key={project.id || index} 
                className="detailed-project-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Top: Icon & Badge */}
                <div className="project-card-header">
                  <div className="project-icon-box">
                    <IconComponent size={26} className="project-icon" />
                  </div>
                  <span className="project-type-badge">{project.badge}</span>
                </div>

                {/* Title & Overview */}
                <div className="project-heading-block">
                  <h3 className="project-heading">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>

                {/* Key Features & Architecture Section */}
                {project.keyFeatures && (
                  <div className="project-features-block">
                    <h4 className="features-subheading">Key Highlights & Modules:</h4>
                    <ul className="project-features-list">
                      {project.keyFeatures.map((feature, i) => (
                        <li key={i} className="project-feature-item">
                          <CheckCircle2 size={16} className="feature-check-icon" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack Pills */}
                <div className="project-tech-block">
                  <h4 className="features-subheading">Tech Stack:</h4>
                  <div className="project-tech-list">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        <Code2 size={12} className="tech-tag-icon" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Dedicated GitHub Action Box */}
                <div className="project-github-action-wrapper">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dedicated-github-box"
                    aria-label={`Open ${project.title} source code on GitHub`}
                  >
                    <div className="github-box-left">
                      <div className="github-box-icon">
                        <GithubIcon size={22} />
                      </div>
                      <div className="github-box-info">
                        <span className="github-box-title">View Source Code</span>
                        <span className="github-box-handle">github.com/pgokulraj61</span>
                      </div>
                    </div>

                    <div className="github-box-arrow">
                      <span>Open Repo</span>
                      <ExternalLink size={16} />
                    </div>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
