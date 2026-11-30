import React from 'react';
import { ArrowUpRight, Printer } from 'lucide-react';

export function ResumeView({ data }) {
  const { resume, person } = data;

  return (
    <main className="subpage resume-page">
      <div className="resume-head">
        <h1 className="subpage-title">{resume.heading}</h1>
        <button
          type="button"
          className="resume-print-btn"
          onClick={() => window.print()}
        >
          <Printer size={15} />
          <span>Save PDF</span>
        </button>
      </div>

      <p className="resume-summary">
        {person.name} &mdash; {resume.summary}
      </p>

      <section className="resume-section" aria-label="Education">
        <h2 className="resume-section-title">Education</h2>
        <div className="resume-timeline">
          {resume.education.map((item) => (
            <div key={`${item.degree}-${item.board}`} className="resume-item">
              <div className="resume-item-meta">
                <span className="resume-period">{item.period}</span>
                <span className="resume-location">{item.board}</span>
              </div>
              <div className="resume-item-body">
                <h3>{item.degree}</h3>
                <p>{item.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-label="Selected Projects">
        <h2 className="resume-section-title">Projects</h2>
        <div className="resume-timeline">
          {resume.projects.map((proj) => (
            <div key={proj.name} className="resume-item">
              <div className="resume-item-meta">
                <span className="resume-period">{proj.period}</span>
                <span className="resume-location">{proj.role}</span>
              </div>
              <div className="resume-item-body">
                <h3>
                  <a
                    href={proj.url}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-project-link"
                  >
                    <span>{proj.name}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </h3>
                <p>{proj.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-section" aria-label="Capabilities">
        <h2 className="resume-section-title">Capabilities</h2>
        <div className="resume-caps">
          {resume.capabilities.map((cap) => (
            <div key={cap} className="resume-cap-pill">
              {cap}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
