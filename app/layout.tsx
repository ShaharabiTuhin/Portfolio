import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import Chatbot from "@/components/Chatbot";
import CursorBackground from "@/components/CursorBackground";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  title: "Gazi Shaharabi Anwar Tuhin | Computer Engineer & AI Researcher",
  description:
    "Portfolio of Gazi Shaharabi Anwar Tuhin: AI/ML research, published and upcoming papers, software projects, UI/UX, and student leadership at IIUC, Chattogram.",
  metadataBase: new URL("https://www.stuhin.tech"),
  openGraph: {
    title: "Gazi Shaharabi Anwar Tuhin",
    description: "Computer Engineer | AI & ML Researcher | UI/UX Designer",
    type: "website",
    url: "https://www.stuhin.tech",
  },
};

// Runs BEFORE first paint: saved choice → else system preference → else dark.
// This is what stops the white-flash / dark-flash on load.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){document.documentElement.classList.add("dark");}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="mesh" aria-hidden="true" />
        <CursorBackground />
        {children}
        <div className="floating-controls">
          <BackToTop />
          <Chatbot />
        </div>
      </body>
    </html>
  );
}
