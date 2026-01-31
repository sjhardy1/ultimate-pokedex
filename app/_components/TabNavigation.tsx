"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TabNavigation() {
  const pathname = usePathname();

  const tabs = [
    { name: "Pokemon", href: "/pokemon" },
    { name: "Locations", href: "/locations" },
    { name: "Moves", href: "/moves" },
    { name: "Generations", href: "/generations" },
  ];

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-[#0b0b0b] border-b border-zinc-200 dark:border-zinc-800 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`px-4 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                isActive(tab.href)
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {tab.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
