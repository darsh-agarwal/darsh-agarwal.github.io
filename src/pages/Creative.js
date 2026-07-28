import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import HaikuGrid from '../components/HaikuGrid';
import HaikuModal from '../components/HaikuModal';
import { withBasePath } from '../utils/sitePaths';
import './Creative.css';

const Creative = () => {
  const location = useLocation();
  const [haikus, setHaikus] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(withBasePath('/creative-manifest.json'))
      .then((response) => (response.ok ? response.json() : []))
      .then(setHaikus)
      .catch(() => setHaikus([]))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get('haiku');
    if (!id || !haikus.length) return;
    const match = haikus.find((item) => item.id === id);
    if (match) setSelected(match);
  }, [haikus, location.search]);

  const dailyCount = useMemo(
    () => haikus.filter((item) => /^Day \d+$/i.test(item.caption)).length,
    [haikus]
  );

  return (
    <div className="creative-page">
      <header className="creative-header">
        <h1>Haikus</h1>
        <p className="creative-subtitle">
          {loading
            ? 'Loading…'
            : `${haikus.length} pieces · ${dailyCount} from the 365 series`}
        </p>
      </header>

      {loading ? (
        <p className="creative-status">Loading haikus…</p>
      ) : haikus.length === 0 ? (
        <p className="creative-status">
          No haikus found. Run <code>npm run sync:haikus</code> to import from your Haikus folder.
        </p>
      ) : (
        <HaikuGrid haikus={haikus} onSelect={setSelected} />
      )}

      {selected && <HaikuModal haiku={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Creative;
