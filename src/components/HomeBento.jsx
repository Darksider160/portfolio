import React, { useState } from 'react';
import {
  ArrowUpRight,
  GraduationCap,
  Instagram,
  Layers,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { ToolIcon } from './ToolIcons';

export function HomeBento({ data, onNavigate }) {
  const { person, tools, portfolio } = data;
  const [hoveredTitle, setHoveredTitle] = useState(null);
  // Duplicate tools list for seamless marquee on narrow widths
  const marqueeTools = [...tools, ...tools];
  const featuredProjects = portfolio.projects.slice(0, 2);
  const heroTitle = hoveredTitle || person.name;

  const hoverProps = (label) => ({
    onMouseEnter: () => setHoveredTitle(label),
    onMouseLeave: () => setHoveredTitle(null),
    onFocus: () => setHoveredTitle(label),
    onBlur: () => setHoveredTitle(null),
  });

  return (
    <main className="home-bento-stage">
      {/* Giant display name whose lower edge sits behind the frosted top edge of the top bento cards */}
      <div className="hero-wordmark-wrap" aria-hidden="false">
        <h1 key={heroTitle} className="hero-wordmark hero-wordmark-swap">
          {heroTitle}
        </h1>
      </div>

      <section className="bento-grid" aria-label="Portfolio navigation">
        {/* Row 1: About + Portfolio (frosted top edge overlaps bottom of hero name) */}
        <button
          type="button"
          className="bento-card bento-about bento-frosted-top"
          onClick={() => onNavigate('about')}
          {...hoverProps('About')}
        >
          <span className="bento-frost-sheen" aria-hidden="true" />
          <div className="bento-card-visual bento-about-visual">
            <div className="bento-icon-badge" aria-hidden="true">
              <User size={18} strokeWidth={1.6} />
            </div>
            <div className="bento-visual-copy">
              <span className="bento-visual-kicker">{person.role}</span>
              <p className="bento-visual-sub">
                Clarity, layout craft &amp; user-centered systems.
              </p>
            </div>
          </div>
          <div className="bento-card-footer">
            <span className="bento-label">About</span>
            <ArrowUpRight className="bento-arrow" size={16} strokeWidth={1.6} aria-hidden="true" />
          </div>
        </button>

        <button
          type="button"
          className="bento-card bento-portfolio bento-frosted-top"
          onClick={() => onNavigate('portfolio')}
          {...hoverProps('Portfolio')}
        >
          <span className="bento-frost-sheen" aria-hidden="true" />
          <div className="bento-card-visual bento-portfolio-visual">
            <div className="bento-portfolio-intro">
              <div className="bento-icon-badge" aria-hidden="true">
                <Layers size={18} strokeWidth={1.6} />
              </div>
              <div className="bento-visual-copy">
                <span className="bento-visual-kicker">0{featuredProjects.length} Live Projects</span>
                <p className="bento-visual-sub">Selected web &amp; product interfaces</p>
              </div>
            </div>

            <div className="bento-mini-previews" aria-hidden="true">
              {featuredProjects.map((project) => (
                <div key={project.id} className="bento-mini-thumb">
                  <img
                    src={project.backdrop}
                    alt=""
                    className="bento-mini-thumb-img"
                  />
                  <div className="bento-mini-thumb-overlay">
                    <span className="bento-mini-thumb-title">{project.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bento-card-footer">
            <span className="bento-label">Portfolio</span>
            <ArrowUpRight className="bento-arrow" size={16} strokeWidth={1.6} aria-hidden="true" />
          </div>
        </button>

        {/* Row 2: Contact + Portrait + (Tools / Resume) */}
        <button
          type="button"
          className="bento-card bento-contact"
          onClick={() => onNavigate('contact')}
          {...hoverProps('Contact')}
        >
          <div className="bento-card-visual bento-contact-visual">
            <div className="bento-icon-badge" aria-hidden="true">
              <Mail size={18} strokeWidth={1.6} />
            </div>

            <div className="bento-contact-chips">
              <span className="bento-contact-chip">
                <Mail size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{person.email}</span>
              </span>
              <span className="bento-contact-chip">
                <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>{person.phone}</span>
              </span>
              <span className="bento-contact-chip">
                <Instagram size={14} strokeWidth={1.6} aria-hidden="true" />
                <span>@dhruvsharma160</span>
              </span>
            </div>
          </div>
          <div className="bento-card-footer">
            <span className="bento-label">Contact</span>
            <ArrowUpRight className="bento-arrow" size={16} strokeWidth={1.6} aria-hidden="true" />
          </div>
        </button>

        <div
          className="bento-card bento-portrait"
          role="button"
          tabIndex={0}
          onClick={() => onNavigate('about')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigate('about');
            }
          }}
          aria-label={`Portrait of ${person.name} — view About`}
        >
          <img
            src={person.portrait}
            alt={person.name}
            className="bento-portrait-img"
            loading="eager"
          />
          <div className="bento-portrait-vignette" aria-hidden="true" />
        </div>

        <div className="bento-tools-card" aria-label="Core design and engineering tools">
          <div className="tools-marquee-viewport">
            <div className="tools-marquee-track">
              {marqueeTools.map((tool, idx) => (
                <div
                  key={`${tool.id}-${idx}`}
                  className="tool-tile"
                  title={`${tool.name} — ${tool.subtitle}`}
                >
                  <ToolIcon id={tool.id} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="bento-card bento-resume"
          onClick={() => onNavigate('resume')}
          {...hoverProps('Resume')}
        >
          <div className="bento-card-visual bento-resume-visual">
            <div className="bento-icon-badge is-compact" aria-hidden="true">
              <GraduationCap size={16} strokeWidth={1.6} />
            </div>
            <div className="bento-edu-pills" aria-hidden="true">
              <span>BCA</span>
              <span>CBSE</span>
              <span>ICSE</span>
            </div>
          </div>
          <div className="bento-card-footer">
            <span className="bento-label">Resume</span>
            <ArrowUpRight className="bento-arrow" size={16} strokeWidth={1.6} aria-hidden="true" />
          </div>
        </button>
      </section>
    </main>
  );
}
