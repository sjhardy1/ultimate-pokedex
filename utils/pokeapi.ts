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

export interface ListItem {
  name: string;
  url: string;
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
  learned_by_pokemon: Array<{
    name: string;
    url: string;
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
 * Fetch Pokemon list. Returns all Pokemon with minimal data (name and URL only).
 * Single API call for optimal performance.
 */
export async function fetchPokemonList(): Promise<{ items: ListItem[]; count: number }> {
  try {
    const response = await fetch(`${API_BASE}/pokemon?limit=10000`, {
      next: { revalidate: 3600 }, // 1 hour
    });

    if (!response.ok) throw new Error("Failed to fetch Pokemon list");

    const data = await response.json();

    return { items: data.results, count: data.count };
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

/**
 * Fetch location list. Returns all locations with minimal data (name and URL only).
 * Single API call for optimal performance.
 */
export async function fetchLocationList(): Promise<{ items: ListItem[]; count: number }> {
  try {
    const response = await fetch(`${API_BASE}/location?limit=10000`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Failed to fetch locations list");

    const data = await response.json();

    return { items: data.results, count: data.count };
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

/**
 * Fetch move list. Returns all moves with minimal data (name and URL only).
 * Single API call for optimal performance.
 */
export async function fetchMoveList(): Promise<{ items: ListItem[]; count: number }> {
  try {
    const response = await fetch(`${API_BASE}/move?limit=10000`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) throw new Error("Failed to fetch moves list");

    const data = await response.json();

    return { items: data.results, count: data.count };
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

/**
 * Fetch generation list. Returns all generations with minimal data (name and URL only).
 * Single API call for optimal performance.
 */
export async function fetchGenerationList(): Promise<{ items: ListItem[]; count: number }> {
  try {
    const response = await fetch(`${API_BASE}/generation?limit=10000`, {
      next: { revalidate: 86400 }, // 24 hours (rarely changes)
    });

    if (!response.ok) throw new Error("Failed to fetch generations list");

    const data = await response.json();

    return { items: data.results, count: data.count };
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
export async function fetchPokemonByMove(moveNameOrId: string | number): Promise<ListItem[]> {
  try {
    const move = await fetchMoveDetail(moveNameOrId);
    if (!move) return [];

    // Fetch Pokemon that learn this move
    const { items: pokemonList } = await fetchPokemonList();
    const result: ListItem[] = [];

    for (const pokemonItem of pokemonList) {
      const pokemon = await fetchPokemonDetail(pokemonItem.name);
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