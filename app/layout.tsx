import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-body' });
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'Mes už Ateitį | Pilietinis judėjimas',
  description:
    'Pilietinis judėjimas „Mes už Ateitį“ buria žmones, siekiančius tvarios, atviros ir solidarios Lietuvos. Prisijunk prie pokyčių!',
  metadataBase: new URL('https://agentic-9d4ecc2b.vercel.app'),
  openGraph: {
    title: 'Mes už Ateitį | Pilietinis judėjimas',
    description:
      'Prisijunk prie „Mes už Ateitį“ ir kurkime tvarią, skaidrią ir socialiai teisingą Lietuvos ateitį kartu.',
    url: 'https://agentic-9d4ecc2b.vercel.app',
    siteName: 'Mes už Ateitį',
    locale: 'lt_LT',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mes už Ateitį | Pilietinis judėjimas',
    description: 'Kviečiame jungtis į judėjimą už tvarią ir socialiai teisingą Lietuvą.'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
