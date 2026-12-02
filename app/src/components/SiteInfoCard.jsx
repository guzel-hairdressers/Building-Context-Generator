import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import { downloadSiteExport } from '../utils/sceneExporter';

const CITY_COORDS = {
  prs: { lat: 48.8656, lon: 2.3364 },
  nyc: { lat: 40.7580, lon: -73.9855 },
  bcn: { lat: 41.3917, lon: 2.1649 },
  chi: { lat: 41.8781, lon: -87.6298 },
  tokyo: { lat: 35.6938, lon: 139.7034 },
  ldn: { lat: 51.5128, lon: -0.0918 },
  hk: { lat: 22.2819, lon: 114.1581 },
  sgp: { lat: 1.2839, lon: 103.8515 },
};

export const SiteInfoCard = ({ isEmbed = false }) => {
  const filteredSites = useStore((s) => s.filteredSites);
  const activeSiteIndex = useStore((s) => s.activeSiteIndex);
  const deleteCustomSite = useStore((s) => s.deleteCustomSite);

  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );
  const [exportingFmt, setExportingFmt] = useState(null);
  const [exportError, setExportError] = useState('');
  const [copied, setCopied] = useState(false);

  const site = filteredSites[activeSiteIndex];

  useEffect(() => {
    setExportError('');
    setCopied(false);
  }, [site?.site_id]);

  if (!site) {
    return (
      <div id="site-info-card" className="glass-card">
        <div id="site-city-title">NO MATCHING SITES</div>
        <div id="site-coords">Adjust filters to view sites</div>
      </div>
    );
  }

  const avgStoreys = Math.round((site.avg_height_m || 0) / 3.2);
  const maxStoreys = Math.round((site.max_height_m || 0) / 3.2);

  const cityCoord = CITY_COORDS[site.city_code] || { lat: 48.8656, lon: 2.3364 };
  const latVal = typeof site.lat === 'number' && !isNaN(site.lat) ? site.lat : (cityCoord.lat || 0);
  const lonVal = typeof site.lon === 'number' && !isNaN(site.lon) ? site.lon : (cityCoord.lon || 0);

  const handleExport = async (fmt) => {
    if (exportingFmt) return;
    setExportingFmt(fmt);
    setExportError('');
    try {
      await downloadSiteExport(site, fmt);
    } catch (err) {
      setExportError(err.message || 'Export failed');
    } finally {
      setExportingFmt(null);
    }
  };

  const buildShareUrl = () => {
    const base = `${window.location.origin}${window.location.pathname}`;
    if (site.is_client_only) {
      const q = new URLSearchParams({
        lat: String(latVal.toFixed(6)),
        lon: String(lonVal.toFixed(6)),
        name: site.city_name || 'Custom Site',
      });
      return `${base}?${q.toString()}`;
    }
    return `${base}?site=${encodeURIComponent(site.site_id)}`;
  };

  const handleShare = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.history.replaceState(null, '', url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div id="site-info-card" className={`glass-card ${collapsed ? 'mobile-collapsed' : ''}`}>
      <div className="site-card-header-row">
        <div id="site-city-title" title={(site.city_name || site.city_code).toUpperCase()}>
          {(site.city_name || site.city_code).toUpperCase()}
        </div>
        <div className="site-card-header-actions">
          {site.is_custom && (
            <button
              className="btn-icon-delete"
              onClick={() => deleteCustomSite(site.site_id)}
              title="Remove Custom Site"
              aria-label="Remove Custom Site"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
          <button
            type="button"
            className="btn-collapse-mobile"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expand site details' : 'Collapse site details'}
            aria-expanded={!collapsed}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              {collapsed ? <polyline points="6 9 12 15 18 9"></polyline> : <polyline points="18 15 12 9 6 15"></polyline>}
            </svg>
          </button>
        </div>
      </div>

      <div className="mobile-compact-summary">
        <span>{site.site_area_m2?.toFixed(0) || '--'} m² ({site.area_tier})</span>
        <button
          type="button"
          className="btn-export-mini"
          onClick={() => handleExport('obj')}
          disabled={Boolean(exportingFmt)}
          title="Download 3D OBJ for Rhino / Blender"
        >
          {exportingFmt === 'obj' ? '...' : 'OBJ'}
        </button>
      </div>

      <div className="site-card-details">
        <div id="site-coords">
          Lat: {latVal.toFixed(4)}, Lon: {lonVal.toFixed(4)}
        </div>
        <div className="info-grid">
          <div className="info-item full-width">
            <span className="info-label">SITE AREA</span>
            <span className="info-val">
              {site.site_area_m2?.toFixed(1) || '--'} m² ({site.area_tier})
            </span>
          </div>
          <div className="info-item full-width">
            <span className="info-label">CONTEXT HEIGHT</span>
            <span className="info-val">
              {site.avg_height_m?.toFixed(1) || 0}m | {site.max_height_m?.toFixed(1) || 0}m
            </span>
          </div>
          <div className="info-item full-width">
            <span className="info-label">CONTEXT STOREYS</span>
            <span className="info-val">
              {avgStoreys} | {maxStoreys}
            </span>
          </div>
        </div>

        <div className="export-section">
          <span className="info-label">EXPORT 3D / DATA</span>
          <div className="export-btn-row">
            <button
              type="button"
              className="btn-export"
              onClick={() => handleExport('obj')}
              disabled={Boolean(exportingFmt)}
              title="Download Wavefront OBJ (Rhino / Blender / SketchUp, meters Z-up)"
            >
              {exportingFmt === 'obj' ? '...' : 'OBJ'}
            </button>
            <button
              type="button"
              className="btn-export"
              onClick={() => handleExport('glb')}
              disabled={Boolean(exportingFmt)}
              title="Download Binary glTF (.glb)"
            >
              {exportingFmt === 'glb' ? '...' : 'GLB'}
            </button>
            <button
              type="button"
              className="btn-export"
              onClick={() => handleExport('json')}
              disabled={Boolean(exportingFmt)}
              title="Download Site Geometry & Metrics JSON (Grasshopper / Python)"
            >
              {exportingFmt === 'json' ? '...' : 'JSON'}
            </button>
            {!isEmbed && (
              <button
                type="button"
                className={`btn-export btn-share-link ${copied ? 'copied' : ''}`}
                onClick={handleShare}
                title="Copy direct shareable URL for this site"
              >
                {copied ? 'Copied' : 'Link'}
              </button>
            )}
          </div>
          {exportError && <div className="export-error-msg">{exportError}</div>}
        </div>
      </div>
    </div>
  );
};
