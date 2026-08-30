import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const corm = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant" });

export const metadata: Metadata = {
  title: "ZYVQORA — Apple Marketplace, Repair & Custom Covers",
  description: "Premium Pakistani Apple marketplace by Muhammad Umar and Syed Faaiz Bin Shan e Ali",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${corm.variable}`}>
      <body className="noise min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
