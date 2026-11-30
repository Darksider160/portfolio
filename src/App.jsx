import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from './data/portfolio';
import { TopBar } from './components/TopBar';
import { HomeBento } from './components/HomeBento';
import { AboutView } from './components/AboutView';
import { PortfolioView } from './components/PortfolioView';
import { ContactView } from './components/ContactView';
import { ResumeView } from './components/ResumeView';

const VALID_VIEWS = new Set(['home', 'about', 'portfolio', 'contact', 'resume']);

function getInitialView() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_VIEWS.has(hash) ? hash : 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState(getInitialView);
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (view) => {
    const next = VALID_VIEWS.has(view) ? view : 'home';
    setActiveView(next);
    window.location.hash = next === 'home' ? '' : next;
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="app-shell">
      <div className="app-frame">
        <TopBar
          person={PORTFOLIO_DATA.person}
          activeView={activeView}
          onNavigate={navigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <div className="view-transition" key={activeView}>
          {activeView === 'home' && (
            <HomeBento data={PORTFOLIO_DATA} onNavigate={navigate} />
          )}
          {activeView === 'about' && <AboutView data={PORTFOLIO_DATA} />}
          {activeView === 'portfolio' && <PortfolioView data={PORTFOLIO_DATA} />}
          {activeView === 'contact' && <ContactView data={PORTFOLIO_DATA} />}
          {activeView === 'resume' && <ResumeView data={PORTFOLIO_DATA} />}
        </div>
      </div>
    </div>
  );
}
