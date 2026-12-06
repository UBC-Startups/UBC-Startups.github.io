import type { Metadata } from "next";
import localFont from "next/font/local";
import CaseHackLanding from "./CaseHackLanding";

const pixel = localFont({ src: "./fonts/jersey-10-latin-400-normal.woff2", variable: "--font-ch-jersey", display: "swap" });
const terminal = localFont({ src: "./fonts/vt323-latin-400-normal.woff2", variable: "--font-ch-vt", display: "swap" });
const mono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/jetbrains-mono-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-ch-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CaseHack | UBC Startups",
  description: "A two-day case competition × hackathon where students from every faculty crack a real industry challenge. Feb 6–7.",
};

export default function Page() {
  return <CaseHackLanding fontClassName={`${pixel.variable} ${terminal.variable} ${mono.variable}`} />;
}
