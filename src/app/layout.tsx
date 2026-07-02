import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Surat Lamaran | Nur Afif Misbahuddin",
  description: "Generator surat lamaran kerja profesional",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
