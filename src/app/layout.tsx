import type { Metadata } from "next";
import "./globals.css";
import { StudioProvider } from "@/components/StudioProvider";
import { NowPlayingBar } from "@/components/NowPlayingBar";
import { EnquiryDialog } from "@/components/EnquiryDialog";
import { MediaEmbedDialog } from "@/components/MediaEmbedDialog";
import { ProjectDialog } from "@/components/ProjectDialog";
import { StudioTourDialog } from "@/components/StudioTourDialog";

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
    default: "Amplogic Audio (@Amplogic_Audio) | Music & Audio Studio",
    template: "%s | Amplogic Audio",
  },
  description:
    "Amplogic Audio is your one stop solution for all your musical needs. Explore webshows, OTT platform dubbing, original music, and take a virtual studio tour.",
  keywords: [
    "Amplogic Audio",
    "Mixing and Mastering",
    "OTT Platform Dubbing",
    "Music Production",
    "Studio Tour",
    "Webshows Audio",
  ],
  openGraph: {
    type: "website",
    title: "Amplogic Audio (@Amplogic_Audio)",
    description:
      "Amplogic Audio is your one stop solution for all your musical needs.",
    siteName: "Amplogic Audio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amplogic Audio (@Amplogic_Audio)",
    description:
      "Amplogic Audio is your one stop solution for all your musical needs.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh bg-[#a7a7a7] text-[#111111] selection:bg-[#111111]/15 selection:text-[#111111]">
        <a
          href="#main-content"
          className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-[#111111] px-4 py-2 text-sm font-semibold text-white shadow-lg"
        >
          Skip to main content
        </a>
        <StudioProvider>
          {children}
          <NowPlayingBar />
          <StudioTourDialog />
          <MediaEmbedDialog />
          <ProjectDialog />
          <EnquiryDialog />
        </StudioProvider>
      </body>
    </html>
  );
}
