import React from 'react';
import { useStore, percentToArea, areaToPercent } from '../store/useStore';

export const FilterBar = () => {
  const filters = useStore((s) => s.filters);
  const setFilter = useStore((s) => s.setFilter);
  const selectTier = useStore((s) => s.selectTier);
  const resetFilters = useStore((s) => s.resetFilters);
  const setCustomModalOpen = useStore((s) => s.setCustomModalOpen);

  const minPercent = areaToPercent(filters.minArea);
  const maxPercent = areaToPercent(filters.maxArea);

  return (
    <div id="filter-bar" className="glass-bar wide-bar">
      {/* 1. City Section (Far Left, ALL preselected by default) */}
      <div className="filter-group compact filter-city">
        <span className="group-title baseline-title city-label">City</span>
        <select
          id="select-city"
          aria-label="City"
          className="custom-select"
          value={filters.city}
          onChange={(e) => setFilter('city', e.target.value)}
        >
          <option value="ALL">All Cities</option>
          <option value="prs">Paris</option>
          <option value="nyc">NYC</option>
          <option value="tokyo">Tokyo</option>
          <option value="bcn">Barcelona</option>
          <option value="ldn">London</option>
          <option value="chi">Chicago</option>
          <option value="hk">Hong Kong</option>
          <option value="sgp">Singapore</option>
        </select>
      </div>

      {/* 2. Size Tier Presets (Above Site Area slider on desktop; top-center row on mobile) */}
      <div className="filter-tiers">
        <div className="tier-buttons right-aligned">
          {['ANY', 'XS', 'S', 'M', 'L', 'XL'].map((t) => (
            <button
              key={t}
              className={`tier-btn ${filters.activeTier === t ? 'active' : ''}`}
              onClick={() => selectTier(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Site Area Slider Block */}
      <div className="filter-group flex-grow filter-area-block">
        <div className="group-header slider-head-row">
          <span className="group-title baseline-title">Site Area</span>
          <span className="range-values-inline">{filters.minArea}-{filters.maxArea} m²</span>
        </div>

        <div className="dual-range-container">
          <input
            type="range"
            min="0"
            max="100"
            step="0.2"
            value={minPercent}
            aria-label="Minimum site area"
            onChange={(e) => {
              const valPercent = parseFloat(e.target.value);
              const newMin = percentToArea(valPercent);
              setFilter('minArea', Math.min(newMin, filters.maxArea));
            }}
          />
          <input
            type="range"
            min="0"
            max="100"
            step="0.2"
            value={maxPercent}
            aria-label="Maximum site area"
            onChange={(e) => {
              const valPercent = parseFloat(e.target.value);
              const newMax = percentToArea(valPercent);
              setFilter('maxArea', Math.max(newMax, filters.minArea));
            }}
          />
          <div className="range-track"></div>
        </div>

        <div className="range-values-below">
          {filters.minArea} m² - {filters.maxArea} m²
        </div>
      </div>

      {/* 4. Context Height Slider Block */}
      <div className="filter-group flex-grow filter-height-block">
        <div className="group-header slider-head-row">
          <span className="group-title baseline-title">Context Height</span>
          <span className="range-values-inline">{filters.minHeight}-{filters.maxHeight}m</span>
        </div>

        <div className="dual-range-container">
          <input
            type="range"
            min="10"
            max="300"
            step="5"
            value={filters.minHeight}
            aria-label="Minimum context height"
            onChange={(e) => setFilter('minHeight', Math.min(parseInt(e.target.value, 10), filters.maxHeight))}
          />
          <input
            type="range"
            min="10"
            max="300"
            step="5"
            value={filters.maxHeight}
            aria-label="Maximum context height"
            onChange={(e) => setFilter('maxHeight', Math.max(parseInt(e.target.value, 10), filters.minHeight))}
          />
          <div className="range-track"></div>
        </div>

        <div className="range-values-below">
          {filters.minHeight}m - {filters.maxHeight}m
        </div>
      </div>

      {/* 5. Action Buttons Stack (Custom Site on desktop, Reset always accessible) */}
      <div className="filter-action-stack">
        <button
          className="btn-action-stacked btn-custom-desktop"
          onClick={() => setCustomModalOpen(true)}
          title="Fetch & Choose Custom Global Site Location"
        >
          Custom Site
        </button>
        <button
          className="btn-action-stacked btn-reset"
          onClick={resetFilters}
          title="Reset All Filters"
        >
          <span className="desktop-only-inline">Reset Filters</span>
          <span className="mobile-only-inline">Reset</span>
        </button>
      </div>
    </div>
  );
};
