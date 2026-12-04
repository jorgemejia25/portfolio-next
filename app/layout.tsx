import type { Metadata, Viewport } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

export const metadata: Metadata = {
  title: 'Jorge Mejía | Full Stack Software Engineer',
  description: 'Full stack software engineer in Guatemala City. Web apps, APIs and microservices used by millions, shipped remotely on US Central time.',
};

export const viewport: Viewport = {
  themeColor: '#08090C',
  colorScheme: 'dark',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
