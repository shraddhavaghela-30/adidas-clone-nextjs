import "@/styles/globals.css";
import Layout from "../../components/layout";
import Head from "next/head";
import { useAutoLogout } from "./../../hooks/useAutoLogout"
import { Toaster } from "react-hot-toast";


export default function App({ Component, pageProps }) {
  useAutoLogout()
  const getLayout = Component.getLayout || ((page) => page);
  return (
    <>
      <Head>
        <title>Adidas Admin</title>
        <link rel="icon" href="/adidas.svg" />
      </Head>
      <Toaster />
      {getLayout(<Component {...pageProps} />)}
    </>
  );
}
