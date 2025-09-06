import { useState, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import Head from "next/head";
import {
  RainbowKitProvider,
  getDefaultConfig,
  darkTheme,
} from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";
import { WagmiProvider } from "wagmi";
import {
  mainnet,
  sepolia,
  polygon,
  bsc,
  base,
  holesky,
  polygonAmoy,
} from "wagmi/chains";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Layout from "../components/layout/Layout";
import "../styles/globals.css";

const PROJECT_ID = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;

const config = getDefaultConfig({
  appName: "ERC20 Token Creator",
  projectId: PROJECT_ID, // Get one at https://cloud.walletconnect.com
  chains: [mainnet, polygon, bsc, base, sepolia, holesky, polygonAmoy],
  ssr: true,
});

const queryClient = new QueryClient();

function MyApp({ Component, pageProps }) {
  const [mounted, setMounted] = useState(false);

  // Ensure window is available before rendering wallet components
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <>
      <Head>
        <title>Crypto King - Create Your ERC20 Token in Minutes</title>
        <meta
          name="description"
          content="Launch your custom ERC20 token without coding. Choose from Standard, Mintable, Burnable, or Full-Featured tokens. Deploy instantly across multiple networks."
        />
        <link rel="icon" href="/logo.png" />
      </Head>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider
            theme={darkTheme({
              accentColor: "#d946ef", // fuchsia-500
              accentColorForeground: "white",
              borderRadius: "medium",
            })}
          >
            <Layout>
              <Component {...pageProps} />
              <Toaster position="bottom-right" />
            </Layout>
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </>
  );
}

export default MyApp;
