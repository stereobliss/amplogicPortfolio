import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StudioProvider } from "@/components/StudioProvider";
import { NowPlayingBar } from "@/components/NowPlayingBar";
import { EnquiryDialog } from "@/components/EnquiryDialog";
import { ProjectDialog } from "@/components/ProjectDialog";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

function resolveMetadataBase(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: {
    default: "Amplogic Audio | Crafting Sound. Shaping Experiences.",
    template: "%s | Amplogic Audio",
  },
  description:
    "Boutique audio production, mixing & mastering, OTT platform dubbing, and original music studio.",
  keywords: [
    "Amplogic Audio",
    "Audio Production",
    "Mixing and Mastering",
    "OTT Platform Dubbing",
    "Sound Design",
    "Original Music",
    "Ad Films Audio",
  ],
  openGraph: {
    type: "website",
    title: "Amplogic Audio | Crafting Sound. Shaping Experiences.",
    description:
      "Boutique audio production, mixing & mastering, OTT platform dubbing, and original music studio.",
    siteName: "Amplogic Audio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amplogic Audio | Crafting Sound. Shaping Experiences.",
    description:
      "Boutique audio production, mixing & mastering, OTT platform dubbing, and original music studio.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="min-h-dvh bg-[#0b0a09] text-[#f5efe6] selection:bg-[#d7ab6e]/30 selection:text-[#f5efe6]">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-[#d7ab6e] px-4 py-2 text-sm font-semibold text-[#0b0a09] shadow-lg"
        >
          Skip to main content
        </a>
        <StudioProvider>
          {children}
          <NowPlayingBar />
          <ProjectDialog />
          <EnquiryDialog />
        </StudioProvider>
      </body>
    </html>
  );
}
