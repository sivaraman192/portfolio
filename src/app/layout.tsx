import type { Metadata } from 'next';
import './globals.css';
import LenisProvider from '@/components/LenisProvider';
import CinematicVideo from '@/components/CinematicVideo';
import CustomCursor from '@/components/CustomCursor';

export const metadata: Metadata = {
  title: 'Sivaraman M — Junior Software Developer',
  description:
    'Interactive 3D developer portfolio of Sivaraman M — Python, SQL, Backend Development, React, Node.js, and Spring Boot.',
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="bg-bg text-text antialiased selection:bg-[#c40024]/50 selection:text-[#f5f5f5]">
        <LenisProvider>
          <CinematicVideo />
          <CustomCursor />
          <div className="relative z-10">{children}</div>
        </LenisProvider>
      </body>
    </html>
  );
}
