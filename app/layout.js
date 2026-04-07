import { Syne } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
});

export const metadata = {
  title: 'Hali Hash',
  description: 'Premium pressed hash rosin — curated for connoisseurs.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={syne.variable}>
      <body style={{ fontFamily: 'var(--font-syne), sans-serif' }}>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
