import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Rawclass Dental Clinic | Thoughtful dental care in Nigeria',
  description: 'Rawclass Dental Clinic — care that feels personal.',
  openGraph: { title: 'Rawclass Dental Clinic', description: 'Care that feels personal.', images: ['/rawclass-logo.svg'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
