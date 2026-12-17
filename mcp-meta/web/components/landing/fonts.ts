import { Geist, Geist_Mono } from "next/font/google";

/* The landing's two typefaces, exposed as --lb-sans and --lb-mono. */
const sans = Geist({ subsets: ["latin"], variable: "--lb-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--lb-mono", display: "swap" });

export const LANDING_FONTS = `${sans.variable} ${mono.variable}`;
