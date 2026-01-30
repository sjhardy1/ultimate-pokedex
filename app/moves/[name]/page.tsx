import { fetchMoveDetail, fetchMoveList, fetchPokemonList, fetchPokemonDetail } from "@/utils/pokeapi";
import BackButton from "@/_components/BackButton";
import TypeBadge from "@/_components/TypeBadge";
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

  const getFlavorText = () => {
    const unique = new Map<string, string>();
    move.flavor_text_entries?.forEach((entry) => {
      const version = entry.version_group.name;
      if (!unique.has(version)) {
        unique.set(version, entry.flavor_text.replace(/\f/g, " ").trim());
      }
    });
    return Array.from(unique.entries()).slice(0, 5);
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
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 capitalize font-medium">
                      {version.replace("-", " ")}
                    </p>
                    <p className="text-zinc-700 dark:text-zinc-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pokémon that can learn this move */}
      <PokemonWhoLearnMove moveName={move.name} />
    </div>
  );
}

async function PokemonWhoLearnMove({ moveName }: { moveName: string }) {
  const { items: pokemonList } = await fetchPokemonList();
  const pokemonWithMove: string[] = [];

  // Batch fetch Pokemon details
  const detailPromises = pokemonList.slice(0, 500).map((p) => fetchPokemonDetail(p.id));
  const pokemonDetails = await Promise.all(detailPromises);

  pokemonDetails.forEach((pokemon) => {
    if (pokemon && pokemon.moves.some((m) => m.move.name === moveName)) {
      pokemonWithMove.push(pokemon.name);
    }
  });

  if (pokemonWithMove.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Pokémon that learn this move</h3>
        <p className="text-zinc-600 dark:text-zinc-400">No Pokémon found that can learn this move (in the first 500)</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
        Pokémon that learn this move ({pokemonWithMove.length})
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {pokemonWithMove.map((name) => (
          <Link
            key={name}
            href={`/pokemon/${encodeURIComponent(name)}`}
            className="px-3 py-2 rounded bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-sm text-zinc-900 dark:text-zinc-50 capitalize transition-colors text-center"
          >
            {name.replace("-", " ")}
          </Link>
        ))}
      </div>
    </div>
  );
}
