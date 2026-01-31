"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

interface LocationItem {
  name: string;
  region?: { name: string };
}

export default function PokemonLocationSearch({ locations }: { locations: LocationItem[] }) {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!q) return locations;
    const lower = q.toLowerCase();
    return locations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(lower) ||
        loc.region?.name?.toLowerCase().includes(lower)
    );
  }, [locations, q]);

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search locations..."
          className="w-full sm:w-64 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50"
        />
        <div className="text-sm text-zinc-600 dark:text-zinc-400">
          Showing {filtered.length} of {locations.length}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {filtered.map((loc) => (
          <Link
            key={loc.name}
            href={`/locations/${encodeURIComponent(loc.name)}`}
            className="px-3 py-2 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm text-zinc-900 dark:text-zinc-50 capitalize transition-colors text-center"
          >
            {loc.name.replace(/-/g, " ")}
            {loc.region?.name && (
              <span className="block text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                {loc.region.name.replace(/-/g, " ")}
              </span>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
