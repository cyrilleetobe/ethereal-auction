import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ethereal | Enchères d'un autre monde",
  description: "La plateforme d'enchères en ligne la plus fluide et avancée.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable} antialiased dark`}>
      <body className="min-h-screen flex flex-col text-white">
        <Header />
        <main className="flex-1 flex flex-col pt-24 pb-12 px-6 lg:px-12 max-w-[1600px] mx-auto w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
