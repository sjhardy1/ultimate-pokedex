import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TabNavigation from "@/_components/TabNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ultra Pokémon Database",
  description: "Your ultimate Pokémon game companion to find information, play games, or quiz yourself.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen bg-zinc-50 dark:bg-black">
          {/* Large header */}
          <header className="w-full h-72 sm:h-96 flex items-center justify-center bg-zinc-200 dark:bg-zinc-900 relative">
            <div className="absolute inset-0 bg-[url('/header-placeholder.jpg')] bg-cover bg-center opacity-0" />
            <div className="z-10 text-center px-6">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-black dark:text-zinc-50">
                Ultra Pokémon Database
              </h1>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">Your ultimate Pokémon game companion</p>
            </div>
          </header>

          {/* Tab Navigation */}
          <TabNavigation />

          {/* Main content */}
          <main className="w-full flex justify-center py-6 px-4">
            <div className="w-full max-w-4xl">
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
