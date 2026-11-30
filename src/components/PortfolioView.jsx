import React, { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

function ProjectMockup({ project }) {
  if (project.mockupType === 'phone') {
    return (
      <div className="mockup-phone">
        <div className="mockup-phone-notch" />
        <div className="mockup-phone-status">
          <span>9:41</span>
          <span className="mockup-phone-signals">•••</span>
        </div>
        <div className="mockup-phone-body">
          <div className="mockup-ct-mark" aria-hidden="true">
            <span>{project.brandMark || 'O'}</span>
          </div>
          <div className="mockup-ct-title">{project.brandTitle}</div>
          <div className="mockup-ct-sub">{project.brandTagline}</div>
        </div>
        <div className="mockup-phone-bar" />
      </div>
    );
  }

  if (project.mockupType === 'browser') {
    return (
      <div className="mockup-browser">
        <div className="mockup-browser-bar">
          <span className="mockup-browser-logo">{project.brandLogo || project.title}</span>
          <div className="mockup-browser-nav">
            <span>About</span>
            <span>Programs</span>
            <span className="mockup-browser-pill">Live</span>
          </div>
        </div>
        <div className="mockup-browser-hero">
          <div className="mockup-browser-copy">
            <span className="mockup-badge">{project.brandBadge || 'Featured'}</span>
            <h4>{project.brandTitle}</h4>
            <p>{project.brandTagline}</p>
            <span className="mockup-cta">{project.brandCta || 'Explore'}</span>
          </div>
          <div className="mockup-browser-gallery">
            <div className="mockup-art-tile art-1" />
            <div className="mockup-art-tile art-2" />
            <div className="mockup-art-tile art-3" />
            <div className="mockup-art-tile art-4" />
          </div>
        </div>
        <div className="mockup-browser-strip">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  if (project.mockupType === 'workspace') {
    return (
      <div className="mockup-browser mockup-dark-ui">
        <div className="mockup-browser-bar">
          <span className="mockup-browser-logo">{project.brandTitle}</span>
          <span className="mockup-browser-pill">Live Canvas</span>
        </div>
        <div className="mockup-canvas-nodes">
          <div className="mockup-node">
            <span className="node-dot" />
            <span>System Prompt</span>
          </div>
          <div className="mockup-node-connector" />
          <div className="mockup-node is-active">
            <span className="node-dot" />
            <span>Variant B &bull; 98% match</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mockup-browser mockup-dark-ui">
      <div className="mockup-browser-bar">
        <span className="mockup-browser-logo">{project.brandTitle}</span>
        <span className="mockup-browser-pill">EUR &bull; USD</span>
      </div>
      <div className="mockup-ledger-rows">
        <div className="ledger-metric">
          <small>Net Liquidity</small>
          <strong>$4,820,400</strong>
        </div>
        <div className="ledger-bars">
          <span style={{ height: '42%' }} />
          <span style={{ height: '68%' }} />
          <span style={{ height: '55%' }} />
          <span style={{ height: '90%' }} />
          <span style={{ height: '76%' }} />
        </div>
      </div>
    </div>
  );
}

export function PortfolioView({ data }) {
  const { portfolio } = data;
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main className="subpage portfolio-page">
      <h1 className="portfolio-headline">{portfolio.headline}</h1>

      <section className="projects-grid" aria-label="Selected projects">
        {portfolio.projects.map((project) => (
          <article
            key={project.id}
            className="project-card"
            role="button"
            tabIndex={0}
            onClick={() => setSelectedProject(project)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedProject(project);
              }
            }}
          >
            <div className="project-preview">
              <img
                src={project.backdrop}
                alt={`${project.title} preview`}
                className="project-backdrop"
                style={project.backdropTint ? { filter: project.backdropTint } : undefined}
              />
              {project.mockupType !== 'screenshot' && (
                <div className="project-mockup-stage">
                  <ProjectMockup project={project} />
                </div>
              )}
            </div>
            <footer className="project-meta">
              <span className="project-title">{project.title}</span>
              <span className="project-category">{project.category}</span>
            </footer>
          </article>
        ))}
      </section>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-head">
              <div>
                <span className="project-modal-kicker">
                  {selectedProject.category} &bull; {selectedProject.year}
                </span>
                <h2 id="modal-project-title" className="project-modal-title">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <div className="project-modal-preview">
              <img
                src={selectedProject.backdrop}
                alt={`${selectedProject.title} preview`}
                className="project-backdrop"
                style={
                  selectedProject.backdropTint
                    ? { filter: selectedProject.backdropTint }
                    : undefined
                }
              />
              {selectedProject.mockupType !== 'screenshot' && (
                <div className="project-mockup-stage">
                  <ProjectMockup project={selectedProject} />
                </div>
              )}
            </div>

            <p className="project-modal-summary">{selectedProject.summary}</p>

            <div className="project-modal-cols">
              <div>
                <h3 className="modal-section-label">Key Outcomes</h3>
                <ul className="modal-outcomes">
                  {selectedProject.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="modal-section-label">Role &amp; Stack</h3>
                <p className="modal-role-text">{selectedProject.role}</p>
                <div className="modal-stack-pills">
                  {selectedProject.stack.map((tech) => (
                    <span key={tech} className="stack-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="project-modal-foot">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="modal-live-btn"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
              <button
                type="button"
                className="modal-done-btn"
                onClick={() => setSelectedProject(null)}
              >
                <span>Back to Portfolio</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
