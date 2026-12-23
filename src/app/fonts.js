import { Fraunces, Inter } from "next/font/google";
// Fraunces for section headings, Inter for everything else. Used by the homepage and MAD Films.
export const serif = Fraunces({ variable: "--font-serif-mad", subsets: ["latin"], style: ["normal", "italic"] });
export const sans = Inter({ variable: "--font-sans-mad", subsets: ["latin"] });
export const fontVars = `${serif.variable} ${sans.variable}`;
