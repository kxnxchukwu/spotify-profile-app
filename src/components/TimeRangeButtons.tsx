import type { TimeRange } from '../spotify';
import { StyledRangeButtons } from '../styles';

const RANGES: { value: TimeRange; label: string }[] = [
  { value: 'short_term', label: 'This Month' },
  { value: 'medium_term', label: 'Last 6 Months' },
  { value: 'long_term', label: 'All Time' },
];

type Props = {
  activeRange: TimeRange;
  setActiveRange: (range: TimeRange) => void;
};

const TimeRangeButtons = ({ activeRange, setActiveRange }: Props) => (
  <StyledRangeButtons>
    {RANGES.map(({ value, label }) => (
      <li key={value}>
        <button
          type="button"
          className={activeRange === value ? 'active' : ''}
          aria-pressed={activeRange === value}
          onClick={() => setActiveRange(value)}
        >
          {label}
        </button>
      </li>
    ))}
  </StyledRangeButtons>
);

export default TimeRangeButtons;
