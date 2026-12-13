import './AlbumCard.css';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';

function AlbumCard({ album, stat = 'follows' }) {
  const count = Number(album[stat]);
  const formattedCount = Number.isFinite(count)
    ? new Intl.NumberFormat('en', { notation: 'compact' }).format(count)
    : album[stat];
  const statLabel = stat === 'likes' ? 'like' : 'follow';

  return (
    <Card className="album-card" component="article" elevation={0}>
      <img
        className="album-card__image"
        src={album.image}
        alt={`${album.title} ${stat === 'likes' ? 'song' : 'album'} cover`}
        loading="lazy"
      />
      <div className="album-card__details">
        <Chip
          className="album-card__follows"
          label={`${formattedCount} ${count === 1 ? statLabel : `${statLabel}s`}`}
          size="small"
        />
        <h3 className="album-card__title">{album.title}</h3>
      </div>
    </Card>
  );
}

export default AlbumCard;
