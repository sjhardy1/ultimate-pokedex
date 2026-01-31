"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
}

export default function BackButton({ fallbackHref = "/pokemon" }: BackButtonProps) {
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Go back"
      className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mb-6"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M15.78 3.22a.75.75 0 010 1.06L9.31 10.75H20a.75.75 0 010 1.5H9.31l6.47 6.47a.75.75 0 11-1.06 1.06l-7.75-7.75a.75.75 0 010-1.06l7.75-7.75a.75.75 0 011.06 0z" clipRule="evenodd" />
      </svg>
    </button>
  );
}
