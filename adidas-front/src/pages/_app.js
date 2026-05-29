import "@/styles/globals.css";
import '@/pages/components/layout'
import { Oswald } from "next/font/google";
import { Roboto } from "next/font/google";
import Layout from "@/pages/components/layout";
import Head from "next/head";
import { CartProvider } from "../pages/components/CartContext";
import { WishlistProvider } from "../pages/components/WishlistContext";
const oswald = Oswald({ 
  subsets: ["latin"],
  variable: '--font-oswald',
});
const roboto = Roboto({
  weight: ['200', '300','400', '500', '700', '800'],
  subsets: ["latin"],
  variable: '--font-roboto',
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Adidas</title>
        <link rel="icon" href="/adidas.svg"  />
      </Head>
      <CartProvider>
        <WishlistProvider>
          <main className={`${oswald.variable} ${roboto.variable} font-roboto`}>
            <Layout> 
              <Component {...pageProps} />
            </Layout>
          </main>
        </WishlistProvider>
      </CartProvider>
    </>
  );
}
