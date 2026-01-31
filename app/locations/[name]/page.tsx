import { fetchLocationDetail, fetchLocationAreaDetail, fetchLocationList, fetchPokemonDetail } from "@/utils/pokeapi";
import BackButton from "@/app/_components/BackButton";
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
              key={area.name}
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

async function LocationAreaSection({ areaName }: {areaName: string }) {
  const area = await fetchLocationAreaDetail(areaName);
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
        {/* Aggregate encounters by pokemon name, grouped by version, summing chance percentages per version */}
        {(() => {
          const map = new Map();
          for (const encounter of area.pokemon_encounters) {
            const pname = encounter.pokemon.name;
            if (!map.has(pname)) {
              map.set(pname, { pokemon: encounter.pokemon, versions: new Map() });
            }
            const entry = map.get(pname);
            if (encounter.version_details) {
              for (const v of encounter.version_details) {
                const vname = v.version?.name || "unknown";
                if (!entry.versions.has(vname)) {
                  entry.versions.set(vname, new Map());
                }
                const methodsMap = entry.versions.get(vname);
                if (v.encounter_details) {
                  for (const det of v.encounter_details) {
                    const method = det.method?.name || "unknown";
                    const chance = Number(det.chance) || 0;
                    methodsMap.set(method, (methodsMap.get(method) || 0) + chance);
                  }
                }
              }
            }
          }

          return Array.from(map.values()).map((entry: any) => (
            <div key={entry.pokemon.name} className="border-l-4 border-blue-500 pl-4 py-2">
              <Link
                href={`/pokemon/${encodeURIComponent(entry.pokemon.name)}`}
                className="inline-flex items-center px-3 py-1 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-blue-600 dark:text-blue-300 hover:bg-gray-50 dark:hover:bg-zinc-800 font-semibold text-sm capitalize"
              >
                {entry.pokemon.name.replace("-", " ")}
              </Link>

              {entry.versions && entry.versions.size > 0 && (
                <div className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {Array.from(entry.versions.entries()).map(([vname, methodsMap]: any) => (
                    <div key={vname} className="mb-2">
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium">{(vname.charAt(0).toUpperCase() + vname.slice(1)).replace("-", " ")}</p>
                      <ul className="ml-2 text-xs space-y-1">
                        {Array.from(methodsMap.entries()).map(([method, totalChance]: any) => (
                          <li key={method}>
                            {method.replace(/-/g, " ").replace(/(^|\s)\S/g, (t: string) => t.toUpperCase())} ({Math.round(totalChance)}% chance)
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ));
        })()}
      </div>
    </div>
  );
}
