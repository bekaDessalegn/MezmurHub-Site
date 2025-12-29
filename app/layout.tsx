import type { Metadata } from "next";
import { Noto_Serif } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-noto-serif",
});

export const metadata: Metadata = {
  title: "MezmurHub - Ethiopian Orthodox Mezmur",
  description: "MezmurHub - Your gateway to Ethiopian Orthodox Mezmur songs. Listen, discover, and connect with traditional Ethiopian Orthodox hymns.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${notoSerif.variable} antialiased`}>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
