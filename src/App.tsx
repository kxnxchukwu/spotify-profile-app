import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { initAuth, isConfigured, logout, type AuthResult } from './spotify';
import { GlobalStyle } from './styles';
import { Loader } from './components';
import { Login, Playlist, Playlists, Profile, TopArtists, TopTracks } from './pages';

const StyledLogoutButton = styled.button`
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-md);
  padding: var(--spacing-xs) var(--spacing-sm);
  background-color: rgba(0, 0, 0, 0.7);
  color: var(--white);
  font-size: var(--fz-sm);
  font-weight: 700;
  border-radius: var(--border-radius-pill);
  z-index: 10;

  @media (min-width: 768px) {
    right: var(--spacing-lg);
  }
`;

const StyledCentered = styled.div`
  display: flex;
  align-items: center;
  height: 100vh;
`;

// Scroll to top of page when changing routes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  const [auth, setAuth] = useState<AuthResult | null>(null);

  useEffect(() => {
    void initAuth().then(setAuth);
  }, []);

  let content;
  if (auth === null) {
    content = (
      <StyledCentered>
        <Loader />
      </StyledCentered>
    );
  } else if (auth.status !== 'authenticated') {
    content = (
      <Login error={auth.status === 'error' ? auth.message : undefined} canLogIn={isConfigured} />
    );
  } else {
    content = (
      <BrowserRouter>
        <ScrollToTop />
        <StyledLogoutButton type="button" onClick={logout}>
          Log Out
        </StyledLogoutButton>
        <Routes>
          <Route path="/top-artists" element={<TopArtists />} />
          <Route path="/top-tracks" element={<TopTracks />} />
          <Route path="/playlists/:id" element={<Playlist />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="*" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <div className="app">
      <GlobalStyle />
      {content}
    </div>
  );
};

export default App;
