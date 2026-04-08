import { createGlobalStyle } from 'styled-components';
import { fonts } from './fonts';

export const GlobalStyle = createGlobalStyle`
@font-face {
  font-family: 'Roboto';
  src: url(${fonts.robotoRegular}) format('woff2');
  font-weight: 400;
  font-style: normal;
}

@font-face {
  font-family: 'Roboto';
  src: url(${fonts.robotoMedium}) format('woff2');
  font-weight: 500;
  font-style: normal;
}

body {
  font-family: 'Roboto', sans-serif;
  background-color: ${({ theme }) => theme.colors.grey10};
  color: ${({ theme }) => theme.colors.grey70};
  font-size: ${({ theme }) => theme.fontSize.md};
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-track {
  background: #F8F9FA;
}
::-webkit-scrollbar-thumb {
  border-radius: 4px;
  background-color: rgba(94, 102, 116, 0.5);
  
  border: 1px solid transparent;
  background-clip: content-box;
}
`;
