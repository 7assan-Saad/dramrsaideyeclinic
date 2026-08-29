import Head from 'next/head';
import { PT_Sans, Playfair_Display, Cairo } from 'next/font/google';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { ThemeProvider } from '../contexts/ThemeContext';
import Layout from '../components/Layout.jsx';
import '../styles/globals.css';
import '../styles/callUs.css';
import '../styles/scrollUp.css';

const ptSans = PT_Sans({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body-en'
});

const playfairDisplay = Playfair_Display({
  weight: ['700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-headline-en'
});

const cairo = Cairo({
  weight: ['400', '700'],
  subsets: ['arabic'],
  display: 'swap',
  variable: '--font-body-ar'
});

function MyApp({ Component, pageProps }) {
  const { locale } = useRouter();

  const isArabic = locale === 'ar';

  const fontVariables = isArabic
  ? cairo.className
  : `${ptSans.variable} ${playfairDisplay.variable}`;
  
  useEffect(() => {
    // تحديث dir عند تغيير اللغة
    const dir = isArabic ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', locale || 'en');
  }, [locale]);

  // console.log({pageProps}) // locale > "en" by default

  const mainClassName = pageProps.mainClassName || Component.mainClassName || '';
  return (
    <ThemeProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className={`${fontVariables}`}>
        <Layout t={pageProps.t} mainClassName={mainClassName}>
          <Component {...pageProps} />
        </Layout>
      </div>
    </ThemeProvider>
  );
}

export default MyApp;