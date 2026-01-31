"use client";

import { useState, useMemo, useCallback, memo } from "react";
import Link from "next/link";
import { TYPE_COLORS } from "@/app/_components/TypeBadge";

interface ListItem {
  id?: number;
  name: string;
  [key: string]: any;
}

interface SearchableListProps<T extends ListItem> {
  items: T[];
  baseHref: string;
  displayFields?: string[];
  searchPlaceholder?: string;
}

const getDisplayName = (name: string): string => {
  // Capitalize Roman numerals in generation names for display
  return name.replace(/generation ([ivx]+)/i, (match, numerals) => `Generation ${numerals.toUpperCase()}`);
};

const ListItemCard = memo(function ListItemCard<T extends ListItem>({
  item,
  baseHref,
  types,
}: {
  item: T;
  baseHref: string;
  types: string[];
}) {
  let backgroundStyle: React.CSSProperties = { backgroundColor: "#81000054" }; // Default dark red/grey
  if (types.length === 1) {
    const c = TYPE_COLORS[types[0].toLowerCase()] || "#E5E7EB";
    backgroundStyle = { backgroundColor: c };
  } else if (types.length >= 2) {
    const c1 = TYPE_COLORS[types[0].toLowerCase()] || "#E5E7EB";
    const c2 = TYPE_COLORS[types[1].toLowerCase()] || "#E5E7EB";
    backgroundStyle = {
      backgroundImage: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
    };
  }

  return (
    <Link
      href={`${baseHref}/${encodeURIComponent(item.name)}`}
      className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-700 text-white hover:shadow-lg clickable-hover"
      style={backgroundStyle}
    >
      <div className="text-center">
        {item.sprite ? (
          <div className="flex items-center justify-center mb-2">
            <img
              src={item.sprite}
              alt={item.name}
              className="w-20 h-20 object-contain"
              loading="lazy"
            />
          </div>
        ) : null}

        <h3 className="font-semibold capitalize">{getDisplayName(item.name.replace("-", " "))}</h3>
        {item.id && <p className="text-xs opacity-80">#{item.id}</p>}

        {types.length > 0 && (
          <div className="mt-2 flex justify-center gap-2 flex-wrap">
            {types.map((t) => (
              <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/30">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
});

export default function SearchableList<T extends ListItem>({
  items,
  baseHref,
  displayFields = ["name"],
  searchPlaceholder = "Search...",
}: SearchableListProps<T>) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = useMemo(() => {
    if (!searchTerm) return items;

    const lowerSearch = searchTerm.toLowerCase();
    return items.filter((item) =>
      displayFields.some((field) => {
        const value = item[field];
        return value?.toString().toLowerCase().includes(lowerSearch);
      })
    );
  }, [items, searchTerm, displayFields]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  return (
    <div className="w-full">
      <div className="mb-6">
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
        />
      </div>

      <div className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
        Found {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""}
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-visible"
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const types: string[] = item.types || [];
            return (
              <ListItemCard
                key={item.id || item.name}
                item={item}
                baseHref={baseHref}
                types={types}
              />
            );
          })
        ) : (
          <div className="col-span-full text-center py-8 text-zinc-600 dark:text-zinc-400">
            No results found for "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
}
