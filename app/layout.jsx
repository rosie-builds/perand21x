import './globals.css';
import { Cinzel, Playfair_Display, Great_Vibes, Jost } from 'next/font/google';
import { StoreProvider } from '@/components/Store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomNav from '@/components/BottomNav';

const logoFont = Cinzel({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-logo', display: 'swap' });
const headFont = Playfair_Display({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-head', display: 'swap' });
const scriptFont = Great_Vibes({ subsets: ['latin'], weight: ['400'], variable: '--font-script', display: 'swap' });
const bodyFont = Jost({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata = {
  title: 'PERAND21X MAN — Casual Fashion, Premium Style',
  description:
    'PERAND21X MAN is a premium menswear store: jackets, hoodies, shirts and pants. Free delivery over 1000 EGP across Egypt.',
};

export const viewport = {
  themeColor: '#08080a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${logoFont.variable} ${headFont.variable} ${scriptFont.variable} ${bodyFont.variable}`}>
      <body>
        <StoreProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
