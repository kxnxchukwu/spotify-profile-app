import styled from 'styled-components';
import { login } from '../spotify';

const StyledLoginContainer = styled.main`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-lg);
  height: 100vh;
  padding: var(--spacing-md);
  text-align: center;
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

const Login = ({ error, canLogIn = true }: { error?: string; canLogIn?: boolean }) => (
  <StyledLoginContainer>
    {canLogIn && (
      <StyledLoginButton type="button" onClick={login}>
        Log in to Spotify
      </StyledLoginButton>
    )}
    {error && <StyledError role="alert">{error}</StyledError>}
  </StyledLoginContainer>
);

export default Login;
