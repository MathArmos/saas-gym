import styled from "styled-components";

declare module 'styled-components' {
  export interface DefaultTheme {
    name: string;
    background: string;
    text: string;
    sidebarBg: string;
    outerBg: string;
    moduleBg: string;
    cardBg: string;
    border: string;
    accent: string;
    shadow: string;
    shadowSoft: string;
  }
}