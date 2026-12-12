import {
  SpotifyApi,
  type AudioFeatures,
  type Page,
  type Playlist,
  type SimplifiedPlaylist,
  type Track,
} from '@spotify/web-api-ts-sdk';

/**
 * Spotify auth uses the Authorization Code flow with PKCE, which runs entirely
 * in the browser: no backend and no client secret. The SDK stores the token
 * (and refresh token) in localStorage and refreshes it before it expires.
 */

const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID as string | undefined;
const REDIRECT_URI =
  (import.meta.env.VITE_SPOTIFY_REDIRECT_URI as string | undefined) ?? `${window.location.origin}/`;

const SCOPES = ['user-read-private', 'user-read-email', 'user-top-read', 'playlist-read-private'];

// Key the SDK uses for its cached token (AuthorizationCodeWithPKCEStrategy.cacheKey).
const TOKEN_CACHE_KEY = 'spotify-sdk:AuthorizationCodeWithPKCEStrategy:token';

export const isConfigured = Boolean(CLIENT_ID);

export const sdk = SpotifyApi.withUserAuthorization(CLIENT_ID ?? '', REDIRECT_URI, SCOPES);

export type AuthResult =
  | { status: 'authenticated' }
  | { status: 'unauthenticated' }
  | { status: 'error'; message: string };

const removeQueryParams = (...names: string[]) => {
  const url = new URL(window.location.href);
  names.forEach(name => url.searchParams.delete(name));
  window.history.replaceState({}, document.title, url.pathname + url.search + url.hash);
};

const resolveAuth = async (): Promise<AuthResult> => {
  if (!isConfigured) {
    return { status: 'error', message: 'VITE_SPOTIFY_CLIENT_ID is not set. See README for setup.' };
  }

  const params = new URLSearchParams(window.location.search);

  // The user declined on Spotify's consent screen (or something else went wrong there).
  // Handle it here: the SDK would otherwise just redirect back to Spotify again.
  const error = params.get('error');
  if (error) {
    removeQueryParams('error', 'state');
    return { status: 'error', message: `Spotify login failed: ${error}` };
  }

  // Returning from Spotify with an authorization code, or a token is already stored:
  // authenticate() exchanges the code, or refreshes the stored token if it's expiring.
  if (params.has('code') || window.localStorage.getItem(TOKEN_CACHE_KEY)) {
    try {
      const { authenticated } = await sdk.authenticate();
      return authenticated ? { status: 'authenticated' } : { status: 'unauthenticated' };
    } catch (e) {
      removeQueryParams('code', 'state');
      sdk.logOut();
      return { status: 'error', message: e instanceof Error ? e.message : 'Login failed' };
    }
  }

  return { status: 'unauthenticated' };
};

// Memoised so React StrictMode's double-invoked effects can't exchange the
// single-use authorization code twice.
let authPromise: Promise<AuthResult> | null = null;
export const initAuth = () => (authPromise ??= resolveAuth());

/** Redirects to Spotify's consent screen. */
export const login = () => {
  void sdk.authenticate();
};

export const logout = () => {
  sdk.logOut();
  window.location.assign('/');
};

export type TimeRange = 'short_term' | 'medium_term' | 'long_term';

export const getCurrentUserProfile = () => sdk.currentUser.profile();

export const getCurrentUserPlaylists = () => sdk.currentUser.playlists.playlists(20);

export const getTopArtists = (timeRange: TimeRange = 'short_term') =>
  sdk.currentUser.topItems('artists', timeRange, 50);

export const getTopTracks = (timeRange: TimeRange = 'short_term') =>
  sdk.currentUser.topItems('tracks', timeRange, 50);

export const getPlaylistById = (id: string): Promise<Playlist<Track>> => sdk.playlists.getPlaylist(id);

/** Fetches every page of an offset-paginated endpoint. */
const fetchAllPages = async <T,>(
  fetchPage: (offset: number) => Promise<Page<T>>,
  maxItems = 1000,
): Promise<T[]> => {
  const items: T[] = [];
  let page = await fetchPage(0);
  items.push(...page.items);
  while (page.next && items.length < maxItems) {
    page = await fetchPage(items.length);
    if (page.items.length === 0) break;
    items.push(...page.items);
  }
  return items;
};

export const getAllCurrentUserPlaylists = (): Promise<SimplifiedPlaylist[]> =>
  fetchAllPages(offset => sdk.currentUser.playlists.playlists(50, offset));

/** All tracks in a playlist, skipping podcast episodes and removed/unavailable items. */
export const getAllPlaylistTracks = async (id: string): Promise<Track[]> => {
  const items = await fetchAllPages(offset =>
    sdk.playlists.getPlaylistItems(id, undefined, undefined, 50, offset),
  );
  return items
    .map(item => item.track as Track | null)
    .filter((track): track is Track => Boolean(track && track.type === 'track' && track.id));
};

// Spotify restricted the audio-features endpoint in late 2024: apps without
// extended access get a 403. Once that happens, stop asking for this session.
let audioFeaturesUnavailable = false;

/**
 * Audio features for any number of tracks (batched 100 per request).
 * Resolves to an empty array if the endpoint isn't available to this app.
 */
export const getAudioFeatures = async (trackIds: string[]): Promise<AudioFeatures[]> => {
  if (audioFeaturesUnavailable || trackIds.length === 0) return [];

  const results: AudioFeatures[] = [];
  try {
    for (let i = 0; i < trackIds.length; i += 100) {
      const batch = await sdk.tracks.audioFeatures(trackIds.slice(i, i + 100));
      results.push(...batch.filter(Boolean));
    }
  } catch (e) {
    audioFeaturesUnavailable = true;
    console.info('Audio features are not available to this Spotify app; track sorting is disabled.', e);
    return [];
  }
  return results;
};
