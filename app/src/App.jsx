import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { SceneViewer } from './components/SceneViewer';
import { SiteInfoCard } from './components/SiteInfoCard';
import { FilterBar } from './components/FilterBar';
import { CarouselNav } from './components/CarouselNav';
import { BottomBar } from './components/BottomBar';
import { CustomSiteModal } from './components/CustomSiteModal';
import { generateCustomSiteClient } from './utils/clientSiteGenerator';
import './App.css';

const GITHUB_URL = 'https://github.com/guzel-hairdressers/Building-Context-Generator';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App ErrorBoundary caught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: '#0f172a', fontFamily: 'sans-serif' }}>
          <h2>Application Error</h2>
          <p>{this.state.error?.toString()}</p>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.reload();
            }}
            style={{ padding: '8px 16px', marginTop: '10px', cursor: 'pointer' }}
          >
            Reload App
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const setDataset = useStore((s) => s.setDataset);
  const selectSiteById = useStore((s) => s.selectSiteById);
  const addCustomSite = useStore((s) => s.addCustomSite);
  const urlLoadingMessage = useStore((s) => s.urlLoadingMessage);
  const setUrlLoadingMessage = useStore((s) => s.setUrlLoadingMessage);

  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get('embed') === '1' || params.get('embed') === 'true';

  useEffect(() => {
    const search = new URLSearchParams(window.location.search);
    const siteParam = search.get('site');
    const latParam = parseFloat(search.get('lat'));
    const lonParam = parseFloat(search.get('lon'));
    const nameParam = search.get('name');
    const roadSetback = parseFloat(search.get('road_setback'));
    const bldgSetback = parseFloat(search.get('building_setback'));
    const hasLatLon = Number.isFinite(latParam) && Number.isFinite(lonParam);

    const abortController = new AbortController();

    Promise.all([
      fetch('./data/master_urban_dataset.json').then((r) => (r.ok ? r.json() : [])).catch(() => []),
      fetch('./data/custom_sites_dataset.json').then((r) => (r.ok ? r.json() : [])).catch(() => []),
    ]).then(([masterData, customData]) => {
      const masterArr = Array.isArray(masterData) ? masterData : [];
      const customArr = Array.isArray(customData) ? customData : [];
      setDataset([...masterArr, ...customArr]);
      if (siteParam && !hasLatLon) {
        selectSiteById(siteParam);
      }
    });

    if (hasLatLon) {
      setUrlLoadingMessage(`Extracting OpenStreetMap context${nameParam ? ` for ${nameParam}` : ''}...`);
      generateCustomSiteClient(
        {
          lat: latParam,
          lon: lonParam,
          name: nameParam || 'Custom Site',
          road_setback: Number.isFinite(roadSetback) ? roadSetback : 2.0,
          building_setback: Number.isFinite(bldgSetback) ? bldgSetback : 3.0,
        },
        {
          signal: abortController.signal,
          onProgress: (msg) => setUrlLoadingMessage(msg),
        }
      )
        .then((site) => {
          addCustomSite(site);
          setUrlLoadingMessage('');
        })
        .catch((err) => {
          if (err.name === 'AbortError') return;
          setUrlLoadingMessage(err.message || 'Could not extract location from URL');
          setTimeout(() => setUrlLoadingMessage(''), 4000);
        });
    }

    return () => abortController.abort();
  }, [setDataset, selectSiteById, addCustomSite, setUrlLoadingMessage]);

  return (
    <ErrorBoundary>
      <div className={`app-root ${isEmbed ? 'embed-mode' : ''}`}>
        <SceneViewer />
        <SiteInfoCard isEmbed={isEmbed} />
        {!isEmbed && <FilterBar />}
        {!isEmbed && <CarouselNav />}
        {!isEmbed && <BottomBar />}
        {!isEmbed && <CustomSiteModal />}
        {urlLoadingMessage && (
          <div className="url-loading-toast glass-pill-toggle">{urlLoadingMessage}</div>
        )}
        {isEmbed && (
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="embed-badge glass-pill-toggle"
            title="Powered by Building Context Generator on GitHub"
          >
            Building Context Generator · GitHub
          </a>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
