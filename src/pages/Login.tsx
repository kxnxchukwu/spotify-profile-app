import styled from 'styled-components';
import { login } from '../spotify';

const REPO_URL = 'https://github.com/kxnxchukwu/spotify-profile-app';

const StyledLoginContainer = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-lg);
  min-height: 100vh;
  padding: var(--spacing-md);
  text-align: center;
`;

const StyledIntro = styled.div`
  max-width: 520px;

  h1 {
    margin: 0 0 var(--spacing-sm);
  }

  p {
    color: var(--light-grey);
    margin: 0 0 var(--spacing-xs);
  }
`;

const StyledLoginButton = styled.button`
  display: inline-block;
  background-color: var(--green);
  color: var(--white);
  border-radius: var(--border-radius-pill);
  font-weight: 700;
  font-size: var(--fz-lg);
  padding: var(--spacing-sm) var(--spacing-xl);

  &:hover,
  &:focus {
    background-color: var(--green);
    filter: brightness(1.1);
  }
`;

const StyledError = styled.p`
  color: var(--light-grey);
  max-width: 480px;
`;

const StyledFooter = styled.footer`
  color: var(--light-grey);
  font-size: var(--fz-sm);
  max-width: 520px;

  a {
    text-decoration: underline;
  }
`;

const Login = ({ error, canLogIn = true }: { error?: string; canLogIn?: boolean }) => (
  <StyledLoginContainer>
    <StyledIntro>
      <h1>Listening Profile</h1>
      <p>See your top artists, top tracks and playlists, built from your own Spotify data.</p>
      <p>
        You sign in on Spotify&apos;s own page; this site never sees your password. Your data
        stays in your browser and is not stored on any server.
      </p>
    </StyledIntro>
    {canLogIn && (
      <StyledLoginButton type="button" onClick={login}>
        Continue with Spotify
      </StyledLoginButton>
    )}
    {error && <StyledError role="alert">{error}</StyledError>}
    <StyledFooter>
      An unofficial personal project, not affiliated with or endorsed by Spotify.{' '}
      <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
        Source code on GitHub
      </a>
      .
    </StyledFooter>
  </StyledLoginContainer>
);

export default Login;
