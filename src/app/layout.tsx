import type { Metadata } from "next";
import { Inter, JetBrains_Mono, MedievalSharp } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/hooks/use-game-theme";
import SmoothScrollProvider from "@/components/ui/smooth-scroll-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const medievalSharp = MedievalSharp({ weight: "400", subsets: ["latin"], variable: "--font-fantasy" });

export const metadata: Metadata = {
  title: "Tejo's Multiverse | Full Stack Alchemist",
  description: "A stunning, gaming-inspired portfolio by Tejomurthula Naga Sai Satyanarayana Murthy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${medievalSharp.variable} antialiased bg-black text-white`}
      >
        <ThemeProvider>
          <SmoothScrollProvider>
            {children}
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
