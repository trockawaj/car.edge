import type { Metadata } from "next";
import { Oswald, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CAR EDGE | Renovation & Custom",
  description: "Renovation cars and custom parts dealership.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${oswald.variable} ${notoSansJP.variable}`}>
        {children}
      </body>
    </html>
  );
}
