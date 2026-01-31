import { fetchPokemonList } from "@/utils/pokeapi";
import SearchableList from "@/app/_components/SearchableList";

export const metadata = {
  title: "Pokémon - Ultra Pokémon Database",
  description: "Browse and search all Pokémon",
};

export default async function PokemonListPage() {
  const { items: pokemonItems } = await fetchPokemonList();

  return (
    <div>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Pokémon</h1>

      <SearchableList
        items={pokemonItems}
        baseHref="/pokemon"
        displayFields={["name"]}
        searchPlaceholder="Search Pokémon by name..."
      />
    </div>
  );
}
