import { createTheme } from '@mozabes/ygg-sports/web';

export { THEME_CHOICES, type ThemeChoice } from '@mozabes/ygg-sports/web';

/** Dark (the floodlit pitch) unless the viewer picked otherwise. The bar colours match the page background. */
export const { storedTheme, isDark, applyTheme, initTheme, useTheme, useIsDark } = createTheme({
  key: 'ygg-mls:theme',
  fallback: 'dark',
  barColor: { dark: '#0c1a13', light: '#ffffff' },
});
