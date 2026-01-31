import { fetchLocationList } from "@/utils/pokeapi";
import SearchableList from "@/app/_components/SearchableList";

export const metadata = {
  title: "Locations - Ultra Pokémon Database",
  description: "Browse and search all game locations",
};

export default async function LocationsListPage() {
  const { items: locationItems } = await fetchLocationList();

  return (
    <div>
      <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-6">Locations</h1>

      <SearchableList
        items={locationItems}
        baseHref="/locations"
        displayFields={["name", "region"]}
        searchPlaceholder="Search locations by name or region..."
      />
    </div>
  );
}
