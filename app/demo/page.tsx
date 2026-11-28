import type { Metadata } from 'next';
import { DemoPortfolio } from '@/components/demo/DemoPortfolio';
import './demo.css';

export const metadata: Metadata = {
  title: 'Jorge Mejía — Full Stack Engineer (v3 preview)',
  description: 'Anti-slop redesign preview of Jorge Mejía’s portfolio.',
  robots: { index: false },
};

export default function DemoPage() {
  return <DemoPortfolio />;
}
