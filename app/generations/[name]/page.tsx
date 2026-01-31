import { fetchGenerationDetail, fetchGenerationList, fetchPokemonList } from "@/utils/pokeapi";
import BackButton from "@/app/_components/BackButton";
import Link from "next/link";
import SearchableList from "@/app/_components/SearchableList";

const capitalizeRomanNumerals = (str: string): string => {
  return str.replace(/generation-([ivx]+)/i, (match, numerals) => `Generation ${numerals.toUpperCase()}`);
};

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  const { items: generationList } = await fetchGenerationList();
  return generationList.map((generation) => ({
    name: generation.name,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params;
  const generation = await fetchGenerationDetail(decodeURIComponent(name));

  if (!generation) {
    return {
      title: "Generation Not Found",
      description: "This generation could not be found.",
    };
  }

  return {
    title: `${generation.name} - Ultra Pokémon Database`,
    description: `View Pokémon from generation ${generation.name}`,
  };
}

export default async function GenerationDetailPage({ params }: Props) {
  const { name } = await params;
  const generation = await fetchGenerationDetail(decodeURIComponent(name));

  if (!generation) {
    return (
      <div>
        <BackButton fallbackHref="/generations" />
        <div className="text-center py-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Generation Not Found</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">Could not find "{name}"</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <BackButton fallbackHref="/generations" />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 capitalize mb-2">
          {capitalizeRomanNumerals(generation.name)}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Region: <span className="font-semibold capitalize">{generation.main_region.name.replace("-", " ")}</span>
        </p>
      </div>

      {/* Pokémon in this generation */}
      {generation.pokemon_species && generation.pokemon_species.length > 0 && (
        <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Pokémon ({generation.pokemon_species.length})
          </h2>

          <div>
            <SearchableList
              items={generation.pokemon_species.map((s) => ({ name: s.name }))}
              baseHref="/pokemon"
              searchPlaceholder="Search Pokémon..."
            />
          </div>
        </div>
      )}
    </div>
  );
}
