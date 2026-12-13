import { useMemo } from 'react';
import AlbumCard from './AlbumCard';
import Carousel from './Carousel';

function AlbumCollection({ albums, collapsed, error, loading, onRetry, query, title }) {
  const filteredAlbums = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) {
      return albums;
    }

    return albums.filter((album) =>
      (album.title || '').toLowerCase().includes(normalizedQuery),
    );
  }, [albums, query]);

  if (loading) {
    return (
      <p className="status-message" role="status">
        Loading albums…
      </p>
    );
  }

  if (error) {
    return (
      <div className="status-message status-message--error" role="alert">
        <p>Unable to load albums: {error}</p>
        <button className="retry-button" onClick={onRetry} type="button">
          Try again
        </button>
      </div>
    );
  }

  if (!filteredAlbums.length) {
    return (
      <p className="status-message" role="status">
        {albums.length
          ? `No albums found for “${query.trim()}”.`
          : 'No albums are available right now.'}
      </p>
    );
  }

  const renderAlbumCard = (album) => <AlbumCard album={album} />;

  return collapsed ? (
    <Carousel
      ariaLabel={`${title} carousel`}
      items={filteredAlbums}
      itemLabel="albums"
      renderItem={renderAlbumCard}
    />
  ) : (
    <div className="album-grid">
      {filteredAlbums.map((album) => (
        <AlbumCard album={album} key={album.id || album.title} />
      ))}
    </div>
  );
}

export default AlbumCollection;
