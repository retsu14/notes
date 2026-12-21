import { Archivo, IBM_Plex_Mono, Literata } from "next/font/google";

// Text: Literata (made for long on-screen reading). Headings and interface: Archivo. Code: IBM Plex Mono.
const body = Literata({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const ui = Archivo({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const code = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code", display: "swap" });

export const fontClasses = `${body.variable} ${ui.variable} ${code.variable}`;
