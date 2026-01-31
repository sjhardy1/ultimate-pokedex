"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface Item {
  name: string;
  url?: string;
}

export default function MovePokemonList({ items }: { items: Item[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!q) return items;
    const lower = q.toLowerCase();
    return items.filter((i) => i.name.toLowerCase().includes(lower));
  }, [items, q]);

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Pokémon that learn this move</h3>
        <div className="w-full sm:w-64">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search Pokémon..."
            className="w-full px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50"
          />
        </div>
      </div>

      <div className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">
        Showing {filtered.length} of {items.length}
      </div>

      {filtered.length === 0 ? (
        <div className="text-zinc-600 dark:text-zinc-400">No Pokémon found</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
          {filtered.map((p) => (
            <Link
              key={p.name}
              href={`/pokemon/${encodeURIComponent(p.name)}`}
              className="px-3 py-2 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm text-zinc-900 dark:text-zinc-50 capitalize transition-colors text-center"
            >
              {p.name.replace("-", " ")}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
