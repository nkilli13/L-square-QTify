import { useMemo, useState } from 'react';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import AlbumCard from './AlbumCard';
import Carousel from './Carousel';
import useApiData from '../hooks/useApiData';
import './SongsSection.css';

const SONGS_URL = 'https://qtify-backend.labs.crio.do/songs';
const GENRES_URL = 'https://qtify-backend.labs.crio.do/genres';
const GENRE_ORDER = ['rock', 'pop', 'jazz', 'blues'];

function SongsSection() {
  const songsRequest = useApiData(SONGS_URL);
  const genresRequest = useApiData(GENRES_URL);
  const [selectedGenre, setSelectedGenre] = useState('all');

  const genres = useMemo(() => {
    const fetchedGenres = genresRequest.data.map((genre) =>
      typeof genre === 'string'
        ? { key: genre.toLowerCase(), label: genre }
        : genre,
    );
    const requiredGenres = GENRE_ORDER.map((key) =>
      fetchedGenres.find((genre) => genre.key === key),
    ).filter(Boolean);
    return [{ key: 'all', label: 'All' }, ...requiredGenres];
  }, [genresRequest.data]);

  const filteredSongs = useMemo(() => {
    if (selectedGenre === 'all') return songsRequest.data;

    return songsRequest.data.filter((song) => {
      const genreKey = typeof song.genre === 'object'
        ? song.genre.key || song.genre.label
        : song.genre;
      return String(genreKey).toLowerCase() === selectedGenre.toLowerCase();
    });
  }, [selectedGenre, songsRequest.data]);

  if (songsRequest.loading || genresRequest.loading) {
    return <p className="status-message" role="status">Loading songs…</p>;
  }

  if (songsRequest.error || genresRequest.error) {
    const request = songsRequest.error ? songsRequest : genresRequest;
    return (
      <div className="status-message status-message--error" role="alert">
        <p>Unable to load songs: {request.error}</p>
        <button className="retry-button" onClick={request.retry} type="button">
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="songs-section">
      <Tabs
        aria-label="Filter songs by genre"
        className="songs-section__tabs"
        onChange={(_, value) => setSelectedGenre(value)}
        value={selectedGenre}
        variant="scrollable"
        scrollButtons="auto"
        slotProps={{ indicator: { className: 'songs-section__indicator' } }}
      >
        {genres.map((genre) => (
          <Tab
            disableRipple
            key={genre.key}
            label={genre.label}
            value={genre.key}
          />
        ))}
      </Tabs>
      {filteredSongs.length ? (
        <Carousel
          ariaLabel={`${genres.find((genre) => genre.key === selectedGenre)?.label || 'All'} songs carousel`}
          items={filteredSongs}
          itemLabel="songs"
          renderItem={(song) => <AlbumCard album={song} stat="likes" />}
        />
      ) : (
        <p className="status-message" role="status">No songs in this genre right now.</p>
      )}
    </div>
  );
}

export default SongsSection;
