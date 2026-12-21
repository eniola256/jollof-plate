import type { Metadata } from "next";
import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "http://localhost:3000"),
  title: "Jollof Plate",
  description: "Fill your friends' plates with Christmas love.",
  openGraph: {
    title: "Jollof Plate 🍛🎄",
    description:
      "Get a plate, share your link, and let friends fill it with Christmas messages.",
    siteName: "Jollof Plate",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fredoka.variable} ${nunito.variable} font-sans text-center antialiased`}>
        <header className="border-b-2 border-gold bg-pine text-snow">
          <div className="mx-auto flex max-w-md items-center justify-center gap-2 px-6 py-3">
            <span aria-hidden className="text-gold">★</span>
            <Link href="/" className="font-display text-lg font-bold">
              Jollof Plate
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
