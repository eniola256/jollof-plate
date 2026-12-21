import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dmsans" });

export const metadata: Metadata = {
  title: "Jollof Plate",
  description: "Fill your friends' plates with Christmas love.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${dmSans.variable} font-sans antialiased`}>
        <header className="border-b-2 border-gold bg-pine text-snow">
          <div className="mx-auto flex max-w-md items-center gap-2 px-6 py-3">
            <span aria-hidden className="text-gold">★</span>
            <Link href="/" className="font-display text-lg font-semibold">
              Jollof Plate
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
