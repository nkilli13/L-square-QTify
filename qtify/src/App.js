import { useState } from 'react';
import AlbumCollection from './components/AlbumCollection';
import FeedbackDialog from './components/FeedbackDialog';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Section from './components/Section';
import SongsSection from './components/SongsSection';
import useApiData from './hooks/useApiData';
import './App.css';

const TOP_ALBUMS_URL = 'https://qtify-backend.labs.crio.do/albums/top';
const NEW_ALBUMS_URL = 'https://qtify-backend.labs.crio.do/albums/new';

function App() {
  const [query, setQuery] = useState('');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const topAlbums = useApiData(TOP_ALBUMS_URL);
  const newAlbums = useApiData(NEW_ALBUMS_URL);

  return (
    <div className="app">
      <Navbar
        onFeedbackClick={() => setFeedbackOpen(true)}
        onSearchChange={setQuery}
        searchValue={query}
      />
      <main>
        <div className="hero-background">
          <Hero />
        </div>
        <div className="content">
          <section aria-label="Albums" className="albums-section">
            <Section title="Top Albums">
              {({ collapsed }) => (
                <AlbumCollection
                  albums={topAlbums.data}
                  collapsed={collapsed}
                  error={topAlbums.error}
                  loading={topAlbums.loading}
                  onRetry={topAlbums.retry}
                  query={query}
                  title="Top Albums"
                />
              )}
            </Section>
            <Section title="New Albums">
              {({ collapsed }) => (
                <AlbumCollection
                  albums={newAlbums.data}
                  collapsed={collapsed}
                  error={newAlbums.error}
                  loading={newAlbums.loading}
                  onRetry={newAlbums.retry}
                  query={query}
                  title="New Albums"
                />
              )}
            </Section>
          </section>
          <Section showToggle={false} title="Songs">
            <SongsSection />
          </Section>
        </div>
      </main>
      <FeedbackDialog
        isOpen={feedbackOpen}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  );
}

export default App;
