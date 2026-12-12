import { useEffect, useState, type DependencyList } from 'react';

/**
 * Format milliseconds as a track duration.
 * @example formatDuration(216699) // '3:36'
 */
export const formatDuration = (ms: number): string => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

/** "1 follower", "2 followers" */
export const pluralize = (count: number, noun: string): string =>
  `${count} ${noun}${count === 1 ? '' : 's'}`;

export type AsyncState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

/**
 * Runs an async function when deps change and tracks its loading/error state.
 * Results from stale runs (deps changed, or the component unmounted) are ignored.
 */
export const useAsync = <T,>(fn: () => Promise<T>, deps: DependencyList): AsyncState<T> => {
  const [state, setState] = useState<AsyncState<T>>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    fn().then(
      data => !cancelled && setState({ status: 'success', data }),
      (error: unknown) => {
        console.error(error);
        if (!cancelled) {
          setState({ status: 'error', error: error instanceof Error ? error : new Error(String(error)) });
        }
      },
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return state;
};
