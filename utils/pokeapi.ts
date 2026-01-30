const API_BASE = "https://pokeapi.co/api/v2";

// ============ TYPE DEFINITIONS ============

export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string | null;
    front_shiny: string | null;
    other?: {
      official_artwork?: {
        front_default: string | null;
        front_shiny: string | null;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    stat: { name: string };
    base_stat: number;
  }>;
  abilities: Array<{
    ability: { name: string };
    is_hidden: boolean;
  }>;
  moves: Array<{
    move: { name: string };
  }>;
  height: number;
  weight: number;
}

export interface PokemonListItem {
  name: string;
  id: number;
  sprite: string | null;
}

export interface Location {
  id: number;
  name: string;
  region: {
    name: string;
  };
  areas: Array<{
    name: string;
    id: number;
  }>;
}

export interface LocationArea {
  id: number;
  name: string;
  pokemon_encounters: Array<{
    pokemon: { name: string };
    version_details: Array<{
      version: { name: string };
      encounter_details: Array<{
        method: { name: string };
        chance: number;
      }>;
    }>;
  }>;
}

export interface Move {
  id: number;
  name: string;
  type: {
    name: string;
  };
  power: number | null;
  accuracy: number | null;
  pp: number;
  effect_entries: Array<{
    effect: string;
    language: { name: string };
  }>;
  flavor_text_entries: Array<{
    flavor_text: string;
    version_group: { name: string };
  }>;
}

export interface Generation {
  id: number;
  name: string;
  main_region: {
    name: string;
  };
  pokemon_species: Array<{
    name: string;
  }>;
}

// ============ POKEMON FUNCTIONS ============

/**
 * Fetch Pokemon list. If limit is provided, fetches paginated results. Otherwise fetches all.
 * Returns items with name, id, sprite, and types.
 * @param limit optional limit per request (if not provided, fetches all)
 * @param offset optional offset (only used with limit)
 */
export async function fetchPokemonList(limit?: number, offset?: number): Promise<{ items: PokemonListItem[]; count: number }> {
  try {
    // If limit is not provided, fetch all Pokemon (use a high limit)
    const finalLimit = limit !== undefined ? limit : 10000;
    const finalOffset = offset !== undefined ? offset : 0;
    
    const response = await fetch(`${API_BASE}/pokemon?limit=${finalLimit}&offset=${finalOffset}`, {
      next: { revalidate: 3600 }, // 1 hour
    });

    if (!response.ok) throw new Error("Failed to fetch Pokemon list");

    const data = await response.json();

    // Fetch details for items to get sprite, id and types
    const pokemonDetails = await Promise.all(
      data.results.map(async (pokemon: { name: string; url: string }) => {
        try {
          const detailRes = await fetch(pokemon.url, { next: { revalidate: 3600 } });
          if (!detailRes.ok) return null;
          const detail = await detailRes.json();
          return {
            name: pokemon.name,
            id: detail.id,
            sprite:
              detail.sprites?.other?.official_artwork?.front_default || detail.sprites?.front_default || null,
            types: detail.types?.map((t: any) => t.type.name) || [],
          };
        } catch (err) {
          return null;
        }
      })
    );

    return { items: pokemonDetails.filter((p): p is PokemonListItem => p !== null), count: data.count };
  } catch (error) {
    console.error("Error fetching Pokemon list:", error);
    return { items: [], count: 0 };
  }
}

export async function fetchPokemonDetail(nameOrId: string | number): Promise<Pokemon | null> {
  try {
    const response = await fetch(`${API_BASE}/pokemon/${nameOrId}`, {
      next: { revalidate: 21600 }, // 6 hours
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching Pokemon ${nameOrId}:`, error);
    return null;
  }
}

// ============ LOCATION FUNCTIONS ============

export async function fetchLocationList(limit?: number, offset?: number): Promise<{ items: Array<{ name: string; region: string; id: number }>; count: number }> {
  try {
    // If limit is not provided, fetch all (use a high limit)
    const finalLimit = limit !== undefined ? limit : 10000;
    const finalOffset = offset !== undefined ? offset : 0;
    
    const response = await fetch(`${API_BASE}/location?limit=${finalLimit}&offset=${finalOffset}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Failed to fetch locations list");

    const data = await response.json();

    // Get location details to include region
    const locationDetails = await Promise.all(
      data.results.map(async (location: { name: string; url: string }) => {
        try {
          const detailRes = await fetch(location.url, {
            next: { revalidate: 3600 },
          });
          if (!detailRes.ok) return null;

          const detail = await detailRes.json();
          return {
            name: location.name,
            id: detail.id,
            region: detail.region?.name || "Unknown",
          };
        } catch {
          return null;
        }
      })
    );

    return { items: locationDetails.filter((l) => l !== null), count: data.count };
  } catch (error) {
    console.error("Error fetching locations list:", error);
    return { items: [], count: 0 };
  }
}

export async function fetchLocationDetail(nameOrId: string | number): Promise<Location | null> {
  try {
    const response = await fetch(`${API_BASE}/location/${nameOrId}`, {
      next: { revalidate: 21600 },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching location ${nameOrId}:`, error);
    return null;
  }
}

export async function fetchLocationAreaDetail(areaId: string | number): Promise<LocationArea | null> {
  try {
    const response = await fetch(`${API_BASE}/location-area/${areaId}`, {
      next: { revalidate: 21600 },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching location area ${areaId}:`, error);
    return null;
  }
}

// ============ MOVE FUNCTIONS ============

export async function fetchMoveList(limit?: number, offset?: number): Promise<{ items: Array<{ name: string; id: number; type: string; power: number | null; accuracy: number | null; pp: number }>; count: number }> {
  try {
    // If limit is not provided, fetch all (use a high limit)
    const finalLimit = limit !== undefined ? limit : 10000;
    const finalOffset = offset !== undefined ? offset : 0;
    
    const response = await fetch(`${API_BASE}/move?limit=${finalLimit}&offset=${finalOffset}`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Failed to fetch moves list");

    const data = await response.json();

    // Get move details to include type and power
    const moveDetails = await Promise.all(
      data.results.map(async (move: { name: string; url: string }) => {
        try {
          const detailRes = await fetch(move.url, {
            next: { revalidate: 3600 },
          });
          if (!detailRes.ok) return null;

          const detail = await detailRes.json();
          return {
            name: move.name,
            id: detail.id,
            type: detail.type?.name || "unknown",
            power: detail.power,
            accuracy: detail.accuracy,
            pp: detail.pp,
          };
        } catch {
          return null;
        }
      })
    );

    return { items: moveDetails.filter((m) => m !== null), count: data.count };
  } catch (error) {
    console.error("Error fetching moves list:", error);
    return { items: [], count: 0 };
  }
}

export async function fetchMoveDetail(nameOrId: string | number): Promise<Move | null> {
  try {
    const response = await fetch(`${API_BASE}/move/${nameOrId}`, {
      next: { revalidate: 21600 },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching move ${nameOrId}:`, error);
    return null;
  }
}

// ============ GENERATION FUNCTIONS ============

export async function fetchGenerationList(limit?: number, offset?: number): Promise<{ items: Array<{ name: string; id: number; main_region: string }>; count: number }> {
  try {
    // If limit is not provided, fetch all (use a high limit)
    const finalLimit = limit !== undefined ? limit : 10000;
    const finalOffset = offset !== undefined ? offset : 0;
    
    const response = await fetch(`${API_BASE}/generation?limit=${finalLimit}&offset=${finalOffset}`, {
      next: { revalidate: 86400 }, // 24 hours (rarely changes)
    });

    if (!response.ok) throw new Error("Failed to fetch generations list");

    const data = await response.json();

    // Get generation details to include main region
    const generationDetails = await Promise.all(
      data.results.map(async (generation: { name: string; url: string }) => {
        const detailRes = await fetch(generation.url, {
          next: { revalidate: 86400 },
        });
        if (!detailRes.ok) return null;

        const detail = await detailRes.json();
        return {
          name: generation.name,
          id: detail.id,
          main_region: detail.main_region?.name || "Unknown",
        };
      })
    );

    return { items: generationDetails.filter((g) => g !== null), count: data.count };
  } catch (error) {
    console.error("Error fetching generations list:", error);
    return { items: [], count: 0 };
  }
}

export async function fetchGenerationDetail(nameOrId: string | number): Promise<Generation | null> {
  try {
    const response = await fetch(`${API_BASE}/generation/${nameOrId}`, {
      next: { revalidate: 86400 },
    });

    if (!response.ok) return null;

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching generation ${nameOrId}:`, error);
    return null;
  }
}

// ============ HELPER FUNCTIONS ============

/**
 * Fetch Pokemon that can learn a specific move
 */
export async function fetchPokemonByMove(moveNameOrId: string | number): Promise<PokemonListItem[]> {
  try {
    const move = await fetchMoveDetail(moveNameOrId);
    if (!move) return [];

    // Fetch Pokemon that learn this move
    const { items: pokemonList } = await fetchPokemonList();
    const result: PokemonListItem[] = [];

    for (const pokemonItem of pokemonList) {
      const pokemon = await fetchPokemonDetail(pokemonItem.id);
      if (pokemon?.moves.some((m) => m.move.name === move.name)) {
        result.push(pokemonItem);
      }
    }

    return result;
  } catch (error) {
    console.error("Error fetching Pokemon by move:", error);
    return [];
  }
}

/**
 * Fetch Pokemon found in a specific location area
 */
export async function fetchPokemonByLocationArea(areaId: string | number): Promise<Array<{ name: string; methods: string[] }>> {
  try {
    const area = await fetchLocationAreaDetail(areaId);
    if (!area) return [];

    return area.pokemon_encounters.map((encounter) => ({
      name: encounter.pokemon.name,
      methods: encounter.version_details.flatMap((v) => v.encounter_details.map((e) => e.method.name)),
    }));
  } catch (error) {
    console.error("Error fetching Pokemon by location area:", error);
    return [];
  }
}