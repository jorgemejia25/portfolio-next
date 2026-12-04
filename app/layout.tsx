import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import { THEME_SCRIPT } from '@/lib/theme';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Jorge Mejía | Full Stack Software Engineer',
  description: 'Full stack software engineer in Guatemala City. Web apps, APIs and microservices used by millions, shipped remotely on US Central time.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#060709' },
    { media: '(prefers-color-scheme: light)', color: '#F2F4F7' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
