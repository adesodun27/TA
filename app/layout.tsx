import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Titilope Adesodun, frontend developer',
  description: 'I build fast websites and web apps with Next.js, Supabase and AI. See my work, what I can build for you, and how to reach me.',
  openGraph: { title: 'Titilope Adesodun', description: 'Frontend developer in Ile-Ife. See what I have built and what I can build for you.' },
};
export const viewport: Viewport = { themeColor: '#1A2263' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400..700&display=swap" />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
