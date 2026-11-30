import type { Metadata } from 'next';
import { Fragment_Mono, Schibsted_Grotesk } from 'next/font/google';
import './globals.css';

const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Fragment_Mono({ subsets: ['latin'], weight: '400', variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'Jorge Mejía | Full Stack Software Engineer',
  description: 'Portfolio of Jorge Mejía, a full stack software engineer based in Guatemala City.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem('jm-theme')||'dark'}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
