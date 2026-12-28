import { Manrope, IBM_Plex_Mono, Fraunces } from "next/font/google";

// Text: Fraunces (made for long on-screen reading). Headings and interface: Manrope. Code: IBM Plex Mono.
const body = Fraunces({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const ui = Manrope({ subsets: ["latin"], variable: "--font-ui", display: "swap" });
const code = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code", display: "swap" });

export const fontClasses = `${body.variable} ${ui.variable} ${code.variable}`;
