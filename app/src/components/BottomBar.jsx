import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';

const GITHUB_URL = 'https://github.com/guzel-hairdressers/Building-Context-Generator';

export const BottomBar = () => {
  const filteredSites = useStore((s) => s.filteredSites);
  const activeSiteIndex = useStore((s) => s.activeSiteIndex);
  const setActiveSiteIndex = useStore((s) => s.setActiveSiteIndex);
  const navigateCarousel = useStore((s) => s.navigateCarousel);
  const pickRandomSite = useStore((s) => s.pickRandomSite);
  const mobileFiltersOpen = useStore((s) => s.mobileFiltersOpen);
  const setMobileFiltersOpen = useStore((s) => s.setMobileFiltersOpen);
  const setCustomModalOpen = useStore((s) => s.setCustomModalOpen);

  const total = filteredSites.length;
  const currentNum = total > 0 ? activeSiteIndex + 1 : 0;

  const [inputVal, setInputVal] = useState(String(currentNum));

  useEffect(() => {
    setInputVal(String(currentNum));
  }, [currentNum]);

  const commitValue = () => {
    const num = parseInt(inputVal, 10);
    if (!isNaN(num) && num >= 1 && num <= total) {
      setActiveSiteIndex(num - 1);
    } else {
      setInputVal(String(currentNum));
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      commitValue();
      e.target.blur();
    } else if (e.key === 'Escape') {
      setInputVal(String(currentNum));
      e.target.blur();
    }
  };

  return (
    <div id="bottom-bar" className="glass-bottom-pill">
      <button
        type="button"
        className="mobile-only-nav btn-dock-icon"
        onClick={() => navigateCarousel(-1)}
        aria-label="Previous Site"
        title="Previous Site"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>

      <div id="match-counter-text" style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span className="desktop-only-label">Site</span>
        <input
          type="text"
          className="site-number-input"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onBlur={commitValue}
          onKeyDown={handleKeyDown}
          aria-label="Site number"
          title="Type site number and press Enter to jump to site"
        />
        <span><span className="desktop-only-label">of </span><span className="mobile-only-slash">/</span>{total}</span>
      </div>

      <button
        type="button"
        className="mobile-only-nav btn-dock-icon"
        onClick={() => navigateCarousel(1)}
        aria-label="Next Site"
        title="Next Site"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      <span className="pill-divider desktop-only-item">|</span>
      <button type="button" className="btn-text-action desktop-only-item" onClick={pickRandomSite}>
        Random Site
      </button>

      <span className="pill-divider mobile-only-nav">|</span>
      <button
        type="button"
        className={`btn-text-action mobile-only-nav btn-dock-pill ${mobileFiltersOpen ? 'active' : ''}`}
        onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
      >
        Filters
      </button>
      <button
        type="button"
        className="btn-text-action mobile-only-nav btn-dock-pill btn-dock-primary"
        onClick={() => {
          setMobileFiltersOpen(false);
          setCustomModalOpen(true);
        }}
      >
        + Site
      </button>

      <span className="pill-divider">|</span>
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="github-pill-link"
        title="View source, Python CLI & docs on GitHub"
        aria-label="GitHub repository"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
        <span className="desktop-only-label">GitHub</span>
      </a>
    </div>
  );
};
