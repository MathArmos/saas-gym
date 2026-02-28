import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    name: string;
    // Layout & surfaces
    background: string;
    outerBg: string;
    sidebarBg: string;
    moduleBg: string;
    cardBg: string;
    darkCard: string;
    // Text
    text: string;
    textSecondary: string;
    textMuted: string;
    textInverse: string;
    // Brand
    accent: string;
    // Borders & shadows
    border: string;
    shadow: string;
    shadowSoft: string;
    // Semantic
    success: string;
    successBg: string;
    error: string;
    errorBg: string;
  }
}
