import { fetchLocationByPokemon, fetchPokemonDetail, fetchPokemonList } from "@/utils/pokeapi";
import BackButton from "@/app/_components/BackButton";
import TypeBadge from "@/app/_components/TypeBadge";
import StatDisplay from "@/app/_components/StatDisplay";
import SpriteViewer from "@/app/_components/SpriteViewer";
import PokemonMoveSearch from "@/app/_components/PokemonMoveSearch";
import PokemonLocationSearch from "@/app/_components/PokemonLocationSearch";

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  // Generate static pages for the first 100 Pokémon using the paginated fetch
  const { items } = await fetchPokemonList();
  return items.map((pokemon) => ({ name: pokemon.name }));
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params;
  const pokemon = await fetchPokemonDetail(decodeURIComponent(name));

  if (!pokemon) {
    return {
      title: "Pokémon Not Found",
      description: "This Pokémon could not be found.",
    };
  }

  return {
    title: `${pokemon.name} - Ultra Pokémon Database`,
    description: `View stats, abilities, and moves for ${pokemon.name}`,
  };
}

export default async function PokemonDetailPage({ params }: Props) {
  const { name } = await params;
  const pokemon = await fetchPokemonDetail(decodeURIComponent(name));

  if (!pokemon) {
    return (
      <div>
        <BackButton fallbackHref="/pokemon" />
        <div className="text-center py-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Pokémon Not Found</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">Could not find "{name}"</p>
        </div>
      </div>
    );
  }

  const getSprites = () => {
    const normalSprite =
      pokemon.sprites?.other?.official_artwork?.front_default || pokemon.sprites?.front_default;
    const shinySprite = pokemon.sprites?.other?.official_artwork?.front_shiny || pokemon.sprites?.front_shiny;
    return { normalSprite, shinySprite };
  };

  const { normalSprite, shinySprite } = getSprites();
  const encountersUrl = pokemon.location_area_encounters ?? "";
  const { items: locationItems } = await fetchLocationByPokemon(encountersUrl);

  return (
    <div>
      <BackButton fallbackHref="/pokemon" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Left column: Sprite and basic info */}
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
          <SpriteViewer
            normalSprite={normalSprite}
            shinySprite={shinySprite}
            pokemonName={pokemon.name}
            types={pokemon.types.map((t) => t.type.name)}
          />

          <div className="mt-6 space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 capitalize">
                {pokemon.name}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400">#{pokemon.id}</p>
            </div>

            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Type</h3>
              <div className="flex flex-wrap gap-2">
                {pokemon.types.map((t) => (
                  <TypeBadge key={t.type.name} type={t.type.name} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-50 mb-2">Dimensions</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-zinc-600 dark:text-zinc-400">Height</p>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {(pokemon.height / 10).toFixed(1)}m
                  </p>
                </div>
                <div>
                  <p className="text-zinc-600 dark:text-zinc-400">Weight</p>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-50">
                    {(pokemon.weight / 10).toFixed(1)}kg
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Stats and abilities */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Stats</h3>
            <StatDisplay stats={pokemon.stats} />
          </div>

          {/* Abilities */}
          {pokemon.abilities.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">Abilities</h3>
              <ul className="space-y-2">
                {pokemon.abilities.map((a) => (
                  <li key={a.ability.name} className="text-sm">
                    <span className="capitalize text-zinc-900 dark:text-zinc-50 font-medium">
                      {a.ability.name.replace("-", " ")}
                    </span>
                    {a.is_hidden && (
                      <span className="ml-2 text-xs bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-100 px-2 py-1 rounded">
                        Hidden
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
      {/* Locations */}
      <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow mb-8">
        <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
          Locations ({locationItems.length})
        </h3>
        {locationItems.length > 0 ? (
          <PokemonLocationSearch locations={locationItems} />
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">No encounters found.</p>
        )}
      </div>
      {/* Moves */}
      {pokemon.moves.length > 0 && (
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow mb-8">
          <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            Moves ({pokemon.moves.length})
          </h3>
          <PokemonMoveSearch moves={pokemon.moves} />
        </div>
      )}
    </div>
  );
}
