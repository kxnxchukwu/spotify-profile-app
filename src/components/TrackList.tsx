import type { Track } from '@spotify/web-api-ts-sdk';
import { formatDuration } from '../utils';
import { StyledTrackList } from '../styles';

const TrackList = ({ tracks }: { tracks: Track[] }) =>
  tracks.length ? (
    <StyledTrackList>
      {tracks.map((track, i) => {
        // Smallest album image is last; fall back to whatever exists.
        const image = track.album.images?.at(-1);
        return (
          <li className="track__item" key={`${track.id}-${i}`}>
            <div className="track__item__num">{i + 1}</div>
            <div className="track__item__title-group">
              {image && (
                <div className="track__item__img">
                  <img src={image.url} alt={track.name} />
                </div>
              )}
              <div className="track__item__name-artist">
                <div className="track__item__name overflow-ellipsis">{track.name}</div>
                <div className="track__item__artist overflow-ellipsis">
                  {track.artists.map(artist => artist.name).join(', ')}
                </div>
              </div>
            </div>
            <div className="track__item__album overflow-ellipsis">{track.album.name}</div>
            <div className="track__item__duration">{formatDuration(track.duration_ms)}</div>
          </li>
        );
      })}
    </StyledTrackList>
  ) : (
    <p className="empty-notice">No tracks available</p>
  );

export default TrackList;
