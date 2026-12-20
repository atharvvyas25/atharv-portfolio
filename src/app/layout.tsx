import type { Metadata, Viewport } from 'next';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import { AppShell } from '@/components/layout/AppShell';

export const metadata: Metadata = {
  title: 'Atharv Vyas — Full Stack Developer & E-commerce Operations Manager',
  description: 'Full Stack Developer & E-commerce Operations Manager. Turning ideas into real, useful products.',
  keywords: ['Full Stack Developer', 'E-commerce Operations', 'Fadiction', 'GiftEmotion', 'React Developer', 'Node.js', 'Next.js', 'Atharv Vyas', 'Portfolio'],
  authors: [{ name: 'Atharv Vyas' }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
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
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600;700&family=Patrick+Hand&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-app-bg text-text-primary antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
