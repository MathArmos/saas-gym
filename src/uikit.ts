import { css } from "styled-components";

export const theme = {
colors: {
bg: '#f0f2f5',
sidebarFrom: '#1e293b',
sidebarTo: '#0f172a',
textPrimary: '#1e293b',
textMuted: '#64748b',
cardBg: '#ffffff'
},
radii: {
sm: '8px',
md: '12px',
lg: '16px'
},
shadows: {
sm: '0 2px 10px rgba(0,0,0,0.05)',
md: '0 8px 20px rgba(0,0,0,0.1)'
}
};


export const visuallyHidden = css`
border: 0 !important;
clip: rect(1px, 1px, 1px, 1px) !important;
-webkit-clip-path: inset(50%) !important;
clip-path: inset(50%) !important;
height: 1px !important;
margin: -1px !important;
overflow: hidden !important;
padding: 0 !important;
position: absolute !important;
width: 1px !important;
white-space: nowrap !important;
`;


export const containerMixin = css`
max-width: 1200px;
margin: 0 auto;
padding: 0 20px;
`;


export type Theme = typeof theme;