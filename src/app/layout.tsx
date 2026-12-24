import '@mantine/core/styles.css';

import type { Metadata } from 'next';
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from '@mantine/core';
import { SiteNav } from '@/components/SiteNav';
import { theme } from '@/theme';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'My Site',
  description: 'Built with Next.js + Mantine',
  openGraph: {
    title: 'BACC',
    url: '/',
    type: 'website',
    images: [
      { url: '/manjupoop.jpg', width: 1200, height: 630, alt: 'We are gaming' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
      </head>
      <body>
        <MantineProvider theme={theme} defaultColorScheme="auto">
          <SiteNav />
          {children}
          <SiteFooter />
        </MantineProvider>
      </body>
    </html>
  );
}
