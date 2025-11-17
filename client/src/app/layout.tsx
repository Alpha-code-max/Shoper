import type { Metadata } from "next";
import localFont from "next/font/local";
import ThemeWrapper from "./components/ThemeWrapper";
import "./globals.css";
import Navbar from "./components/NavBar";

// Fonts
const amulya = localFont({
  src: [
    { path: "./fonts/Amulya-Light.otf", weight: "400" },
    { path: "./fonts/Amulya-Bold.otf", weight: "700" },
  ],
  variable: "--font-amulya",
});

const synonym = localFont({
  src: [
    { path: "./fonts/Synonym-Light.otf", weight: "400" },
    { path: "./fonts/Synonym-Medium.otf", weight: "500" },
    { path: "./fonts/Synonym-Semibold.otf", weight: "600" },
  ],
  variable: "--font-synonym",
});

export const metadata: Metadata = {
  title: "Shoper App",
  description: "FastAPI + Next.js + MongoDB SaaS app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${amulya.variable} ${synonym.variable} transition-colors`}
      suppressHydrationWarning
    >
      <body className="font-body min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 antialiased transition-colors duration-300">
        
        {/* Wrap client-side ThemeProvider */}
        <ThemeWrapper>
            <Navbar />
  
          {children}
        </ThemeWrapper>
      </body>
    </html>
  );
}
