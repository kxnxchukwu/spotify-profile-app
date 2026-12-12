import { Link } from 'react-router-dom';
import type { SimplifiedPlaylist } from '@spotify/web-api-ts-sdk';
import { StyledGrid } from '../styles';

const PlaylistsGrid = ({ playlists }: { playlists: SimplifiedPlaylist[] }) => {
  // The playlists endpoint can include null entries for unavailable playlists.
  const visible = playlists.filter(Boolean);
  return visible.length ? (
    <StyledGrid>
      {visible.map(playlist => (
        <li className="grid__item" key={playlist.id}>
          <Link className="grid__item__inner" to={`/playlists/${playlist.id}`}>
            {playlist.images?.[0] && (
              <div className="grid__item__img">
                <img src={playlist.images[0].url} alt={playlist.name} />
              </div>
            )}
            <h3 className="grid__item__name overflow-ellipsis">{playlist.name}</h3>
            <p className="grid__item__label">Playlist</p>
          </Link>
        </li>
      ))}
    </StyledGrid>
  ) : (
    <p className="empty-notice">No playlists available</p>
  );
};

export default PlaylistsGrid;
