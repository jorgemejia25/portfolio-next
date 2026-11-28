import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Jorge Mejía · Full Stack Software Engineer',
  description: 'Full stack software engineer in Guatemala City. Five years building web apps, APIs and microservices, now on a legal-tech platform used by millions.',
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

// Light is the default look; a saved choice wins. Runs before paint so there is no theme flash.
const themeScript = `try{var t=localStorage.getItem('jm-theme');document.documentElement.dataset.theme=t==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
