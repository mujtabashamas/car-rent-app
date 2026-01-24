import '@/styles/globals.css';
import Head from 'next/head';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Acme Concierge - Executive Airport Transfers & Luxury Chauffeur Services</title>
        <meta name="description" content="Acme Concierge provides premium airport transfers and chauffeur-driven travel for executives, corporates, and luxury travelers. Discreet. Reliable. Impeccably timed." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
