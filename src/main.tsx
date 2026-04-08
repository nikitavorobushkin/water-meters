import ReactDOM from 'react-dom/client';
import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from '@/styles/GlobalStyle';
import { theme } from '@/styles/theme';
import { HashRouter } from 'react-router-dom';
import App from '@/App';

// сброс стилей
import '@/styles/normalize.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <ThemeProvider theme={theme}>
    <GlobalStyle />
    <HashRouter>
      <App />
    </HashRouter>
  </ThemeProvider>
);
