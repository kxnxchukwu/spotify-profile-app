import { useState } from 'react';
import { getTopArtists, type TimeRange } from '../spotify';
import { useAsync } from '../utils';
import { ArtistsGrid, ErrorNotice, Loader, SectionWrapper, TimeRangeButtons } from '../components';

const TopArtists = () => {
  const [activeRange, setActiveRange] = useState<TimeRange>('short_term');
  const state = useAsync(() => getTopArtists(activeRange), [activeRange]);

  return (
    <main>
      <SectionWrapper title="Top Artists" breadcrumb>
        <TimeRangeButtons activeRange={activeRange} setActiveRange={setActiveRange} />
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorNotice error={state.error} />}
        {state.status === 'success' && <ArtistsGrid artists={state.data.items} />}
      </SectionWrapper>
    </main>
  );
};

export default TopArtists;
