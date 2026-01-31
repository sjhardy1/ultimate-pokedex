import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Image from "next/image";
import TabNavigation from "@/app/_components/TabNavigation";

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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen bg-zinc-50 dark:bg-black">
          {/* Large header */}
          <header className="w-full h-56 sm:h-72 md:h-80 lg:h-96 flex items-center justify-center bg-zinc-200 dark:bg-zinc-900 relative">
            <div className="absolute inset-0">
              <Image
                src="/images/reshiram-zekrom.jpg"
                alt=""
                fill
                sizes="100vw"
                priority
                className="object-contain md:object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/30 dark:from-black/20 dark:to-black/50 z-10" aria-hidden="true" />
            <div className="z-20 text-center px-6">
              <div className="inline-block bg-black/55 backdrop-blur-lg border border-white/20 px-6 py-3 rounded-lg">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                  ULTRA POKÉMON DATABASE
                </h1>
                <p className="mt-1 text-sm text-white/90">Your ultimate Pokémon game companion</p>
              </div>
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
