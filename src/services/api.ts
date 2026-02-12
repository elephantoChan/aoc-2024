import { Pokemon, PokemonSpecies, EvolutionChain } from '../types/pokemon';

const BASE_URL = 'https://pokeapi.co/api/v2';

export async function getPokemon(idOrName: string | number): Promise<Pokemon> {
  const cached = localStorage.getItem(`pokemon-${idOrName}`);
  if (cached) return JSON.parse(cached);

  const response = await fetch(`${BASE_URL}/pokemon/${idOrName}`);
  if (!response.ok) throw new Error('Pokemon not found');

  const data = await response.json();
  localStorage.setItem(`pokemon-${idOrName}`, JSON.stringify(data));
  return data;
}

export async function getPokemonSpecies(idOrName: string | number): Promise<PokemonSpecies> {
  const cached = localStorage.getItem(`species-${idOrName}`);
  if (cached) return JSON.parse(cached);

  const response = await fetch(`${BASE_URL}/pokemon-species/${idOrName}`);
  if (!response.ok) throw new Error('Pokemon species not found');

  const data = await response.json();
  localStorage.setItem(`species-${idOrName}`, JSON.stringify(data));
  return data;
}

export async function getEvolutionChain(url: string): Promise<EvolutionChain> {
  const cached = localStorage.getItem(`evo-${url}`);
  if (cached) return JSON.parse(cached);

  const response = await fetch(url);
  if (!response.ok) throw new Error('Evolution chain not found');

  const data = await response.json();
  localStorage.setItem(`evo-${url}`, JSON.stringify(data));
  return data;
}

export async function getAllPokemonNames(): Promise<{ name: string, id: number }[]> {
  const cached = localStorage.getItem('all-pokemon-names');
  if (cached) return JSON.parse(cached);

  // Getting first 1010 pokemon for the list
  const response = await fetch(`${BASE_URL}/pokemon?limit=1010`);
  if (!response.ok) throw new Error('Failed to fetch pokemon list');

  const data = await response.json();
  const results = data.results.map((p: any, index: number) => ({
    name: p.name,
    id: index + 1
  }));

  localStorage.setItem('all-pokemon-names', JSON.stringify(results));
  return results;
}

export function getRandomPokemonId(difficulty: 'easy' | 'medium' | 'hard'): number {
  let maxId = 1010;
  if (difficulty === 'easy') maxId = 151;
  else if (difficulty === 'medium') maxId = 386;

  return Math.floor(Math.random() * maxId) + 1;
}
