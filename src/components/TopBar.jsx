import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';

function formatLocationTime(timeZone) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  }
}

export function TopBar({ person, activeView, onNavigate, theme, onToggleTheme }) {
  const [timeStr, setTimeStr] = useState(() => formatLocationTime(person.timeZone));

  useEffect(() => {
    const update = () => setTimeStr(formatLocationTime(person.timeZone));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, [person.timeZone]);

  const isHome = activeView === 'home';

  return (
    <header className="topbar">
      <div className="topbar-left">
        {isHome ? (
          <button
            type="button"
            className="topbar-brand"
            onClick={() => onNavigate('home')}
          >
            {person.name}
          </button>
        ) : (
          <button
            type="button"
            className="topbar-back"
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Home</span>
          </button>
        )}
        <span className="topbar-role">{person.role}</span>
      </div>

      <div className="topbar-right">
        <span className="topbar-location" aria-label="Local time">
          {person.location} &bull; {timeStr}
        </span>
        <button
          type="button"
          className={`theme-toggle ${theme === 'light' ? 'is-light' : ''}`}
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          <span className="theme-toggle-thumb" />
        </button>
      </div>
    </header>
  );
}
