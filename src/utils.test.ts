import { describe, expect, it } from 'vitest';
import { formatDuration, pluralize } from './utils';

describe('formatDuration', () => {
  it('formats minutes and zero-pads seconds', () => {
    expect(formatDuration(216699)).toBe('3:36');
    expect(formatDuration(65000)).toBe('1:05');
    expect(formatDuration(0)).toBe('0:00');
  });
});

describe('pluralize', () => {
  it('only adds an s when the count is not 1', () => {
    expect(pluralize(1, 'song')).toBe('1 song');
    expect(pluralize(0, 'song')).toBe('0 songs');
    expect(pluralize(12, 'Playlist')).toBe('12 Playlists');
  });
});
