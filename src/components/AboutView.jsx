import React, { useEffect, useMemo, useRef, useState } from 'react';

export function AboutView({ data }) {
  const { about, person } = data;
  const words = useMemo(() => about.bio.split(' '), [about.bio]);
  const sectionRef = useRef(null);
  // Start with ~22% illuminated at scroll = 0 to match the signature editorial reveal look
  const [revealRatio, setRevealRatio] = useState(0.22);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollY = window.scrollY;
      const progress = Math.min(1, Math.max(0, scrollY / Math.min(maxScroll, 380)));
      setRevealRatio(0.22 + progress * 0.78);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const illuminatedCount = Math.round(words.length * revealRatio);

  return (
    <main className="subpage about-page" ref={sectionRef}>
      <h1 className="subpage-title">{about.heading}</h1>

      <div className="about-layout">
        <div className="about-spacer" aria-hidden="true" />
        <div className="about-content">
          <p className="about-bio" aria-label={about.bio}>
            {words.map((word, index) => {
              const isLit = index < illuminatedCount;
              return (
                <span
                  key={index}
                  className={`about-word ${isLit ? 'is-lit' : ''}`}
                >
                  {word}
                  {index < words.length - 1 ? ' ' : ''}
                </span>
              );
            })}
          </p>

          <div className="about-portrait-card">
            <img
              src={person.portrait}
              alt={person.name}
              className="about-portrait-img"
            />
          </div>

          <div className="about-highlights">
            {about.highlights.map((item) => (
              <div key={item.label} className="about-highlight-card">
                <span className="about-highlight-label">{item.label}</span>
                <span className="about-highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
