import { useState } from 'react';
import { getTopTracks, type TimeRange } from '../spotify';
import { useAsync } from '../utils';
import { ErrorNotice, Loader, SectionWrapper, TimeRangeButtons, TrackList } from '../components';

const TopTracks = () => {
  const [activeRange, setActiveRange] = useState<TimeRange>('short_term');
  const state = useAsync(() => getTopTracks(activeRange), [activeRange]);

  return (
    <main>
      <SectionWrapper title="Top Tracks" breadcrumb>
        <TimeRangeButtons activeRange={activeRange} setActiveRange={setActiveRange} />
        {state.status === 'loading' && <Loader />}
        {state.status === 'error' && <ErrorNotice error={state.error} />}
        {state.status === 'success' && <TrackList tracks={state.data.items} />}
      </SectionWrapper>
    </main>
  );
};

export default TopTracks;
