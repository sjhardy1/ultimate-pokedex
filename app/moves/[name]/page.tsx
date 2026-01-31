import { fetchMoveDetail, fetchMoveList } from "@/utils/pokeapi";
import BackButton from "@/app/_components/BackButton";
import TypeBadge from "@/app/_components/TypeBadge";
import MovePokemonList from "@/app/_components/MovePokemonList";
import Link from "next/link";

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  const { items: moveList } = await fetchMoveList();
  // Generate static pages for first 50 moves
  return moveList.slice(0, 50).map((move) => ({
    name: move.name,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params;
  const move = await fetchMoveDetail(decodeURIComponent(name));

  if (!move) {
    return {
      title: "Move Not Found",
      description: "This move could not be found.",
    };
  }

  return {
    title: `${move.name} - Ultra Pokémon Database`,
    description: `View details and Pokémon that can learn ${move.name}`,
  };
}

export default async function MoveDetailPage({ params }: Props) {
  const { name } = await params;
  const move = await fetchMoveDetail(decodeURIComponent(name));

  if (!move) {
    return (
      <div>
        <BackButton fallbackHref="/moves" />
        <div className="text-center py-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Move Not Found</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">Could not find "{name}"</p>
        </div>
      </div>
    );
  }

  const getDescription = () => {
    const englishEntry = move.effect_entries?.find((e) => e.language.name === "en");
    return englishEntry?.effect || "No description available";
  };

  const getFlavorText = (): Array<[string, string]> => {
    const map = new Map<string, string[]>();

    move.flavor_text_entries
      ?.filter((e) => e.language?.name === "en")
      .forEach((entry) => {
        const text = entry.flavor_text.replace(/\f/g, " ").replace(/\s+/g, " ").trim();
        const version = entry.version_group?.name || "unknown";

        if (!map.has(text)) map.set(text, []);
        map.get(text)!.push(version);
      });

    return Array.from(map.entries()).map(([text, versions]) => [versions.join(", "), text]);
  };

  return (
    <div>
      <BackButton fallbackHref="/moves" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Basic Info */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow md:col-span-1">
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 capitalize mb-4">
            {move.name.replace("-", " ")}
          </h1>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Type</p>
              <TypeBadge type={move.type.name} />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {move.power && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Power</p>
                  <p className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{move.power}</p>
                </div>
              )}
              {move.accuracy && (
                <div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Accuracy</p>
                  <p className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{move.accuracy}%</p>
                </div>
              )}
            </div>

            <div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Power Points</p>
              <p className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{move.pp}</p>
            </div>
          </div>
        </div>

        {/* Description & Flavor Text */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow md:col-span-2">
          <div className="mb-6">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Effect</h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">{getDescription()}</p>
          </div>

          {getFlavorText().length > 0 && (
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-3">Flavor Text</h3>
              <div className="space-y-2">
                {getFlavorText().map(([version, text]) => (
                  <div key={version} className="text-sm">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {version.split(", ").map((v) => (
                        <span key={v} className="inline-block px-2 py-1 rounded border bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-medium">
                          {v.replace(/-/g, " ").split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
                        </span>
                      ))}
                    </div>
                    <p className="text-zinc-700 dark:text-zinc-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pokémon that can learn this move */}
      <MovePokemonList items={move.learned_by_pokemon || []} />
    </div>
  );
}
// Pokémon list is rendered via a client component (MovePokemonList)
