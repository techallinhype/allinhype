import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "react-hot-toast";
import Layout from "@/Components/Layout/Layout";
import SmoothScroll from "@/Components/Animation/SmoothScroll";

export const metadata: Metadata = {
  title: "All In - Next-Gen Crypto Trading Terminal",
  description:
    "All In is a powerful multi-interface crypto trading bot supporting spot, perpetuals, copy trading, strategy automation, and real-time analytics across HyperCore and HyperEVM. Trade smarter with Telegram integration and portfolio tracking.",
  keywords: [
    "crypto trading bot",
    "DeFi",
    "Telegram trading bot",
    "copy trading",
    "strategy automation",
    "HyperCore",
    "HyperEVM",
    "portfolio tracker",
    "on-chain trading",
    "sniper tools",
  ],
  authors: [{ name: "All In Team", url: "https://allinhype.com" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  themeColor: "#307665",
  openGraph: {
    title: "All In - Trade Smarter with HyperCore & HyperEVM",
    description:
      "Seamlessly trade spot and perpetual crypto assets, copy top wallets, automate strategies, and analyze markets — all from one platform with Telegram integration.",
    url: "https://allinhype.com",
    siteName: "All In",
    images: [
      {
        url: "https://allinhype.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "All In - Crypto Trading Bot",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "All In - Next-Gen Crypto Trading Terminal",
    description:
      "Execute spot, perpetual, and copy trading strategies with real-time insights across HyperCore and HyperEVM — all through an intuitive Telegram-first experience.",
    site: "@ALLINHYPE",
    images: ["https://allinhype.com/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <Toaster position="top-center" reverseOrder={false} />
        <Layout>
          <SmoothScroll>{children}</SmoothScroll>
        </Layout>
      </body>
    </html>
  );
}
