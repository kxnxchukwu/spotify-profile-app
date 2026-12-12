import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { AudioFeatures } from '@spotify/web-api-ts-sdk';
import { getAllPlaylistTracks, getAudioFeatures, getPlaylistById } from '../spotify';
import { pluralize, useAsync } from '../utils';
import { ErrorNotice, Loader, SectionWrapper, TrackList } from '../components';
import { StyledDropdown, StyledHeader } from '../styles';

const SORT_OPTIONS = ['danceability', 'tempo', 'energy'] as const;
type SortKey = (typeof SORT_OPTIONS)[number];

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const Playlist = () => {
  const { id = '' } = useParams();
  const [sortValue, setSortValue] = useState<SortKey | ''>('');

  const playlistState = useAsync(() => getPlaylistById(id), [id]);
  const tracksState = useAsync(() => getAllPlaylistTracks(id), [id]);

  // Audio features power sorting only. Spotify restricts this endpoint for many
  // apps, so if it fails we hide the sort control instead of showing an error.
  const featuresState = useAsync(async () => {
    if (tracksState.status !== 'success') return null;
    return getAudioFeatures(tracksState.data.map(track => track.id));
  }, [tracksState]);

  const featuresById = useMemo(() => {
    const map = new Map<string, AudioFeatures>();
    if (featuresState.status === 'success' && featuresState.data) {
      featuresState.data.forEach(features => map.set(features.id, features));
    }
    return map;
  }, [featuresState]);

  const sortedTracks = useMemo(() => {
    if (tracksState.status !== 'success') return null;
    if (!sortValue || featuresById.size === 0) return tracksState.data;

    const valueOf = (trackId: string) => featuresById.get(trackId)?.[sortValue] ?? -Infinity;
    return [...tracksState.data].sort((a, b) => valueOf(b.id) - valueOf(a.id));
  }, [tracksState, sortValue, featuresById]);

  if (playlistState.status === 'loading') return <Loader />;
  if (playlistState.status === 'error') return <main><ErrorNotice error={playlistState.error} /></main>;

  const playlist = playlistState.data;
  const artwork = playlist.images?.[0]?.url;
  const followers = playlist.followers?.total;
  const trackCount = playlist.tracks?.total;
  const canSort = featuresById.size > 0;

  return (
    <>
      <StyledHeader>
        <div className="header__inner">
          {artwork && <img className="header__img" src={artwork} alt="Playlist Artwork" />}
          <div>
            <div className="header__overline">Playlist</div>
            <h1 className="header__name">{playlist.name}</h1>
            <p className="header__meta">
              {followers ? <span>{pluralize(followers, 'follower')}</span> : null}
              {trackCount !== undefined && <span>{pluralize(trackCount, 'song')}</span>}
            </p>
          </div>
        </div>
      </StyledHeader>

      <main>
        <SectionWrapper title="Playlist" breadcrumb>
          {canSort && (
            <StyledDropdown $active={Boolean(sortValue)}>
              <label className="sr-only" htmlFor="order-select">
                Sort tracks
              </label>
              <select
                name="track-order"
                id="order-select"
                value={sortValue}
                onChange={e => setSortValue(e.target.value as SortKey | '')}
              >
                <option value="">Sort tracks</option>
                {SORT_OPTIONS.map(option => (
                  <option value={option} key={option}>
                    {capitalize(option)}
                  </option>
                ))}
              </select>
            </StyledDropdown>
          )}
          {tracksState.status === 'error' && <ErrorNotice error={tracksState.error} />}
          {sortedTracks ? <TrackList tracks={sortedTracks} /> : tracksState.status === 'loading' && <Loader />}
        </SectionWrapper>
      </main>
    </>
  );
};

export default Playlist;
