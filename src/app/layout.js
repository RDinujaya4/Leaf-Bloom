import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bodyFont = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const displayFont = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata = {
  metadataBase: new URL("https://leafandbloom.example.com"),
  title: {
    default: "Leaf & Bloom | Modern Plant Shop",
    template: "%s | Leaf & Bloom",
  },
  description:
    "Leaf & Bloom is a modern plant shop delivering healthy, hand-picked houseplants — from Monstera to Snake Plant — with care guides to help them thrive.",
  keywords: [
    "plant shop",
    "houseplants",
    "indoor plants",
    "Monstera",
    "plant care",
  ],
  openGraph: {
    title: "Leaf & Bloom | Modern Plant Shop",
    description:
      "Hand-picked houseplants and plant care guides, delivered with care.",
    siteName: "Leaf & Bloom",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased">
        <CartProvider>
          <WishlistProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-sage-700 focus:px-4 focus:py-2 focus:text-cream"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
