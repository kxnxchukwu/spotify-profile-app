import { css } from 'styled-components';

// Only the Book weight ships in public/fonts. Bold text falls back to the
// browser's synthesized bold rather than requesting missing font files.
const fonts = css`
  @font-face {
    font-family: 'Circular Std';
    src: url('/fonts/CircularStd-Book.woff2') format('woff2'),
      url('/fonts/CircularStd-Book.woff') format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
`;

export default fonts;
