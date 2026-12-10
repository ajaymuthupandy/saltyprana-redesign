import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

const harlow = localFont({
  src: "../public/fonts/fnt-harlow-serif.woff",
  variable: "--font-harlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Salty Prana | Yoga Teacher Training & Retreat Centre in Bali",
  description:
    "Yoga Alliance certified 50hr Yin, 200hr and 300hr Vinyasa teacher trainings with Celine & Ben at our own retreat centre in Bali.",
  icons: { icon: "/img/sun.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={harlow.variable}>
      <body>
        <Motion />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
