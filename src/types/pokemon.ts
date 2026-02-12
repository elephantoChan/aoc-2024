export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  stats: Array<{
    stat: {
      name: string;
    };
    base_stat: number;
  }>;
  height: number;
  weight: number;
  base_experience: number;
  abilities: Array<{
    ability: {
      name: string;
    };
    is_hidden: boolean;
  }>;
  species: {
    name: string;
    url: string;
  };
}

export interface PokemonSpecies {
  flavor_text_entries: Array<{
    flavor_text: string;
    language: {
      name: string;
    };
  }>;
  evolution_chain: {
    url: string;
  };
  genera: Array<{
    genus: string;
    language: {
      name: string;
    };
  }>;
  gender_rate: number;
  capture_rate: number;
  egg_groups: Array<{
    name: string;
  }>;
}

export interface EvolutionChain {
  chain: {
    species: {
      name: string;
      url: string;
    };
    evolves_to: Array<any>; // Recursive structure
  };
}

export interface GameState {
  currentPokemon: Pokemon | null;
  species: PokemonSpecies | null;
  isRevealed: boolean;
  score: {
    correct: number;
    total: number;
    streak: number;
  };
  difficulty: 'easy' | 'medium' | 'hard';
  history: string[];
}
