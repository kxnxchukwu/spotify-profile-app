import { getCurrentUserPlaylists, getCurrentUserProfile, getTopArtists, getTopTracks } from '../spotify';
import { pluralize, useAsync } from '../utils';
import { ArtistsGrid, ErrorNotice, Loader, PlaylistsGrid, SectionWrapper, TrackList } from '../components';
import { StyledHeader } from '../styles';

const Profile = () => {
  const state = useAsync(
    async () => {
      const [profile, playlists, topArtists, topTracks] = await Promise.all([
        getCurrentUserProfile(),
        getCurrentUserPlaylists(),
        getTopArtists(),
        getTopTracks(),
      ]);
      return { profile, playlists, topArtists, topTracks };
    },
    [],
  );

  if (state.status === 'loading') return <Loader />;
  if (state.status === 'error') return <main><ErrorNotice error={state.error} /></main>;

  const { profile, playlists, topArtists, topTracks } = state.data;
  const avatar = profile.images?.[0]?.url;
  const followers = profile.followers?.total;

  return (
    <>
      <StyledHeader $type="user">
        <div className="header__inner">
          {avatar && <img className="header__img" src={avatar} alt="Avatar" />}
          <div>
            <div className="header__overline">Profile</div>
            <h1 className="header__name">{profile.display_name}</h1>
            <p className="header__meta">
              <span>{pluralize(playlists.total, 'Playlist')}</span>
              {followers !== undefined && <span>{pluralize(followers, 'Follower')}</span>}
            </p>
          </div>
        </div>
      </StyledHeader>

      <main>
        <SectionWrapper title="Top artists this month" seeAllLink="/top-artists">
          <ArtistsGrid artists={topArtists.items.slice(0, 10)} />
        </SectionWrapper>

        <SectionWrapper title="Top tracks this month" seeAllLink="/top-tracks">
          <TrackList tracks={topTracks.items.slice(0, 10)} />
        </SectionWrapper>

        <SectionWrapper title="Playlists" seeAllLink="/playlists">
          <PlaylistsGrid playlists={playlists.items.slice(0, 10)} />
        </SectionWrapper>
      </main>
    </>
  );
};

export default Profile;
