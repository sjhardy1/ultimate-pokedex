import { fetchGenerationList } from "@/utils/pokeapi";
import SearchableList from "@/app/_components/SearchableList";

export const metadata = {
  title: "Generations - Ultra Pokémon Database",
  description: "Browse all Pokémon generations",
};

export default async function GenerationsListPage() {
  const { items: generationItems } = await fetchGenerationList();

  return (
    <div>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Generations</h1>

      <SearchableList
        items={generationItems}
        baseHref="/generations"
        displayFields={["name", "main_region"]}
        searchPlaceholder="Search generations..."
      />
    </div>
  );
}
