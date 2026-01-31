"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface MoveItem {
  move: { name: string };
}

export default function PokemonMoveSearch({ moves }: { moves: MoveItem[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!q) return moves;
    const lower = q.toLowerCase();
    return moves.filter((m) => m.move.name.toLowerCase().includes(lower));
  }, [moves, q]);

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search moves..."
          className="w-full sm:w-64 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50"
        />
        <div className="text-sm text-zinc-600 dark:text-zinc-400">Showing {filtered.length} of {moves.length}</div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {filtered.map((m) => (
          <Link
            key={m.move.name}
            href={`/moves/${encodeURIComponent(m.move.name)}`}
            className="px-3 py-2 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm text-zinc-900 dark:text-zinc-50 capitalize transition-colors text-center"
          >
            {m.move.name.replace("-", " ")}
          </Link>
        ))}
      </div>
    </div>
  );
}
