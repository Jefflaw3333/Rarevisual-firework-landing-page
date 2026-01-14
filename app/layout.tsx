import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Replacing default Geist with Inter as per preferences
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Handcrafted Doll Bag Charm & Keychain | Rare Visual",
  description: "Elevate your handbag with a handcrafted leather persimmon bag charm. Made with mink fur and an eternal flower. Perfect luxury gift.",
  keywords: ["bag charm", "doll keychain", "handcrafted", "premium gift", "rare visual", "luxury aesthetic"],
  openGraph: {
    title: "Handcrafted Doll Bag Charm & Keychain",
    description: "A limited-edition masterpiece requiring 3+ hours of handiwork. True luxury takes time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn(inter.className, "min-h-screen bg-background font-sans antialiased")}>
        {children}
      </body>
    </html>
  );
}
