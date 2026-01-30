"use client";

import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string; // e.g. "/pokemon"
}

function pageRange(current: number, total: number, delta = 2) {
  const range: number[] = [];
  const left = Math.max(1, current - delta);
  const right = Math.min(total, current + delta);
  for (let i = left; i <= right; i++) range.push(i);
  if (left > 2) range.unshift(-1);
  if (left === 2) range.unshift(1);
  if (right < total - 1) range.push(-2);
  if (right === total - 1) range.push(total);
  // normalize special markers: -1 -> 1, -2 -> total
  return range;
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = pageRange(currentPage, totalPages, 2);

  return (
    <nav className="flex items-center gap-2 mt-6" aria-label="Pagination">
      <Link
        href={`${basePath}?page=${Math.max(1, currentPage - 1)}`}
        className={`px-3 py-1 rounded ${currentPage === 1 ? "opacity-50 pointer-events-none" : "bg-zinc-100 dark:bg-zinc-800"}`}
      >
        Prev
      </Link>

      {pages.map((p, idx) => {
        if (p === -1 || p === -2) return (
          <span key={idx} className="px-2">...</span>
        );
        return (
          <Link
            key={idx}
            href={`${basePath}?page=${p}`}
            className={`px-3 py-1 rounded ${p === currentPage ? "bg-blue-500 text-white" : "bg-zinc-100 dark:bg-zinc-800"}`}
          >
            {p}
          </Link>
        );
      })}

      <Link
        href={`${basePath}?page=${Math.min(totalPages, currentPage + 1)}`}
        className={`px-3 py-1 rounded ${currentPage === totalPages ? "opacity-50 pointer-events-none" : "bg-zinc-100 dark:bg-zinc-800"}`}
      >
        Next
      </Link>
    </nav>
  );
}
