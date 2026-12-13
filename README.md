# Listening Profile

An unofficial, open-source viewer for your Spotify listening stats. Not affiliated with or endorsed by Spotify.

A web app for visualizing your personalized Spotify data: your profile, top artists and top tracks over three time ranges, and your playlists.

Originally built following the "Build a Spotify Connected App" newline course by [Brittany Chiang](https://github.com/bchiang7), since modernized.

**Live app:** [music.kenechukwu.dev](https://music.kenechukwu.dev)

> The app's Spotify integration is in development mode, so only Spotify accounts added to its allowlist can log in.

![screenshot of main app](https://res.cloudinary.com/kxnxchukwu/image/upload/v1642430490/og_sm41dy.png)

### Technologies

- **React 19** + **TypeScript**, built with **Vite**
- **React Router**
- **Styled Components**
- **Spotify Web API** via the official [`@spotify/web-api-ts-sdk`](https://github.com/spotify/spotify-web-api-ts-sdk)

### How login works

The app uses Spotify's [Authorization Code with PKCE](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow) flow, which runs entirely in the browser. There is **no backend and no client secret**: the app is a static site that can be hosted anywhere. Tokens are kept in `localStorage` and refreshed automatically.

## Local setup

1. In the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard/), open (or create) your app and add this **Redirect URI**:

   ```
   http://127.0.0.1:5173/
   ```

   Spotify no longer accepts `localhost` redirect URIs, only the loopback address `127.0.0.1`. The dev server is configured to run there.

2. Copy `.env.example` to `.env` and set your app's **Client ID** (no secret needed):

   ```shell
   cp .env.example .env
   ```

3. Use the Node version in `.nvmrc` (22) and install dependencies:

   ```shell
   nvm install
   npm install
   ```

4. Start the dev server and open <http://127.0.0.1:5173>:

   ```shell
   npm run dev
   ```

### Scripts

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the dev server                         |
| `npm run build`     | Type-check and build to `dist/`              |
| `npm run preview`   | Serve the production build locally           |
| `npm run typecheck` | Type-check only                              |
| `npm test`          | Run unit tests                               |

## Deploying

The build output in `dist/` is a static site. Any static host works; Netlify is set up out of the box.

### Netlify

1. Create a new site from this GitHub repo.
2. Build command: `npm run build`. Publish directory: `dist`.
3. Add the environment variable `VITE_SPOTIFY_CLIENT_ID`.
4. In the Spotify dashboard, add your site's URL as a Redirect URI, with the trailing slash, e.g. `https://your-site.netlify.app/`. Spotify requires HTTPS for non-loopback URIs.

`public/_redirects` makes Netlify serve the app for deep links like `/playlists/123`.

### Other hosts

Set `VITE_SPOTIFY_CLIENT_ID` at build time and configure the host to fall back to `index.html` for unknown paths (single-page app routing). If the app can't be served from the domain root, set `VITE_SPOTIFY_REDIRECT_URI` to match what you registered with Spotify.

## Spotify API notes

- **Development mode:** until an app is granted extended quota, only Spotify users you add under **User Management** in the dashboard can log in. Others will get an error from Spotify.
- **Audio features:** Spotify restricted the audio-features endpoint in late 2024 to apps with extended quota. Without it, the playlist page hides the "Sort tracks" control (by danceability, tempo and energy). This is the case for the live app.
