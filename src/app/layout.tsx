import { Inter, Poppins } from 'next/font/google';

import { siteConfig } from '@/config/site';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Toaster } from 'sonner';

import Layout from '@/components/layout';
import Providers from '@/components/providers';

import { cn } from '@/lib/utils';

import './globals.css';

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});
const fontPoppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={cn(
          'font-sans antialiased',
          fontSans.variable,
          fontPoppins.variable
        )}
      >
        <Providers>
          <Layout>{children}</Layout>
          <Toaster />
        </Providers>
        <GoogleAnalytics gaId={process.env.GOOGLE_ANALYTICS_ID as string} />
      </body>
    </html>
  );
}
