import { getAllCurrentUserPlaylists } from '../spotify';
import { useAsync } from '../utils';
import { ErrorNotice, Loader, PlaylistsGrid, SectionWrapper } from '../components';

const Playlists = () => {
  const state = useAsync(getAllCurrentUserPlaylists, []);

  return (
    <main>
      <SectionWrapper title="Playlists" breadcrumb>
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorNotice error={state.error} />}
        {state.status === 'success' && <PlaylistsGrid playlists={state.data} />}
      </SectionWrapper>
    </main>
  );
};

export default Playlists;
