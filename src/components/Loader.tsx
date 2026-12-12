import styled, { keyframes } from 'styled-components';

const dance = keyframes`
  from {
    height: 10px;
  }
  to {
    height: 100%;
  }
`;

const Bars = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-end;
  overflow: hidden;
  width: 100px;
  min-width: 100px;
  height: 50px;
  margin: 0 auto;
  z-index: 2;
  position: relative;
  left: 0;
  right: 0;
`;

const Bar = styled.div<{ $delay: string }>`
  width: 10px;
  height: 5px;
  margin: 0 2px;
  background-color: var(--dark-grey);
  animation-name: ${dance};
  animation-duration: 400ms;
  animation-play-state: running;
  animation-direction: alternate;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-delay: ${props => props.$delay};
`;

const Loader = () => (
  <Bars role="status" aria-label="Loading">
    {['250ms', '715ms', '475ms', '25ms', '190ms'].map(delay => (
      <Bar key={delay} $delay={delay} />
    ))}
  </Bars>
);

export default Loader;
