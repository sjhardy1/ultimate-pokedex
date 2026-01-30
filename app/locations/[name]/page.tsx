import { fetchLocationDetail, fetchLocationAreaDetail, fetchLocationList, fetchPokemonDetail } from "@/utils/pokeapi";
import BackButton from "@/_components/BackButton";
import Link from "next/link";

interface Props {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  const { items: locationList } = await fetchLocationList();
  // Generate static pages for first 50 locations
  return locationList.slice(0, 50).map((location) => ({
    name: location.name,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { name } = await params;
  const location = await fetchLocationDetail(decodeURIComponent(name));

  if (!location) {
    return {
      title: "Location Not Found",
      description: "This location could not be found.",
    };
  }

  return {
    title: `${location.name} - Ultra Pokémon Database`,
    description: `View Pokémon found at ${location.name}`,
  };
}

export default async function LocationDetailPage({ params }: Props) {
  const { name } = await params;
  const location = await fetchLocationDetail(decodeURIComponent(name));

  if (!location) {
    return (
      <div>
        <BackButton fallbackHref="/locations" />
        <div className="text-center py-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Location Not Found</h1>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2">Could not find "{name}"</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <BackButton fallbackHref="/locations" />

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 capitalize mb-2">
          {location.name.replace("-", " ")}
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Region: <span className="font-semibold capitalize">{location.region.name.replace("-", " ")}</span>
        </p>
      </div>

      {/* Areas */}
      <div className="space-y-6">
        {location.areas && location.areas.length > 0 ? (
          location.areas.map((area) => (
            <LocationAreaSection
              key={area.id}
              areaId={area.id}
              areaName={area.name}
            />
          ))
        ) : (
          <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow text-center">
            <p className="text-zinc-600 dark:text-zinc-400">No areas found in this location</p>
          </div>
        )}
      </div>
    </div>
  );
}

async function LocationAreaSection({ areaId, areaName }: { areaId: number; areaName: string }) {
  const area = await fetchLocationAreaDetail(areaId);

  if (!area || !area.pokemon_encounters || area.pokemon_encounters.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 capitalize mb-4">
          {areaName.replace("-", " ")}
        </h3>
        <p className="text-zinc-600 dark:text-zinc-400">No Pokémon found in this area</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-lg p-6 shadow">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 capitalize mb-4">
        {areaName.replace("-", " ")}
      </h3>

      <div className="space-y-3">
        {area.pokemon_encounters.map((encounter) => (
          <div key={encounter.pokemon.name} className="border-l-4 border-blue-500 pl-4 py-2">
            <Link
              href={`/pokemon/${encodeURIComponent(encounter.pokemon.name)}`}
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline capitalize"
            >
              {encounter.pokemon.name.replace("-", " ")}
            </Link>

            {encounter.version_details && encounter.version_details.length > 0 && (
              <div className="mt-2 space-y-1 text-sm">
                {encounter.version_details.slice(0, 3).map((versionDetail, idx) => (
                  <div key={idx} className="text-zinc-600 dark:text-zinc-400">
                    <p className="capitalize">{versionDetail.version.name.replace("-", " ")}:</p>
                    {versionDetail.encounter_details && versionDetail.encounter_details.length > 0 && (
                      <ul className="ml-2 text-xs">
                        {versionDetail.encounter_details.map((detail, dIdx) => (
                          <li key={dIdx}>
                            {detail.method.name.replace("-", " ")} ({detail.chance}% chance)
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                {encounter.version_details.length > 3 && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-500">
                    +{encounter.version_details.length - 3} more versions
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
