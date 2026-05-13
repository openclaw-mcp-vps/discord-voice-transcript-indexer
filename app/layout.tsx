import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VoiceIndex — Search Spoken Words Across Discord Voice Channels",
  description: "Transcribes Discord voice channels in real-time and creates a searchable index of conversations with speaker identification."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="23e57e55-5563-4c89-a990-8b5d8d64a866"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
