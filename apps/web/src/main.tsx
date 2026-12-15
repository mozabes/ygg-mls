import '@fontsource/big-shoulders-display/800';
import '@fontsource/manrope/400';
import '@fontsource/manrope/600';
import '@fontsource/dm-mono/400';
import '@fontsource/dm-mono/500';
import '@mozabes/ygg-ui/styles';
import '@mozabes/ygg-sports/ui/layout.css';
import '@mozabes/ygg-sports/ui/content.css';
import './styles/theme.css';
import './styles/app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { initTheme } from './lib/theme';

initTheme();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
