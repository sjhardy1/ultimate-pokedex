import { fetchMoveList } from "@/utils/pokeapi";
import SearchableList from "@/app/_components/SearchableList";

export const metadata = {
  title: "Moves - Ultra Pokémon Database",
  description: "Browse and search all Pokémon moves",
};

export default async function MovesListPage() {
  const { items: moveItems } = await fetchMoveList();

  return (
    <div>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Moves</h1>

      <SearchableList
        items={moveItems}
        baseHref="/moves"
        displayFields={["name", "type"]}
        searchPlaceholder="Search moves by name or type..."
      />
    </div>
  );
}
