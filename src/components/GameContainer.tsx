import React, { useState, useEffect, useCallback } from 'react';
import { Pokemon, PokemonSpecies } from '../types/pokemon';
import { getPokemon, getPokemonSpecies, getRandomPokemonId } from '../services/api';
import { PokemonSilhouette } from './PokemonSilhouette';
import { GuessInput } from './GuessInput';
import { ScoreBoard } from './ScoreBoard';
import { PokemonDetails } from './PokemonDetails';
import { SearchBar } from './SearchBar';
import { SettingsPanel } from './SettingsPanel';
import { Lightbulb } from 'lucide-react';

interface Score {
  correct: number;
  total: number;
  streak: number;
}

export const GameContainer: React.FC = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [species, setSpecies] = useState<PokemonSpecies | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isFromSearch, setIsFromSearch] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | null }>({
    message: '',
    type: null,
  });
  const [score, setScore] = useState<Score>(() => {
    const saved = localStorage.getItem('pokemon-score');
    return saved ? JSON.parse(saved) : { correct: 0, total: 0, streak: 0 };
  });
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');
  const [hints, setHints] = useState<{ type: boolean; generation: boolean; firstLetter: boolean }>({
    type: false,
    generation: false,
    firstLetter: false,
  });

  useEffect(() => {
    localStorage.setItem('pokemon-score', JSON.stringify(score));
  }, [score]);

  const loadNewPokemon = useCallback(async () => {
    setLoading(true);
    setError(null);
    setIsRevealed(false);
    setIsFromSearch(false);
    setFeedback({ message: '', type: null });
    setHints({ type: false, generation: false, firstLetter: false });

    try {
      const id = getRandomPokemonId(difficulty);
      const [pokemonData, speciesData] = await Promise.all([
        getPokemon(id),
        getPokemonSpecies(id),
      ]);
      setPokemon(pokemonData);
      setSpecies(speciesData);
    } catch (err) {
      setError('Failed to load Pokemon. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [difficulty]);

  useEffect(() => {
    loadNewPokemon();
  }, [loadNewPokemon]);

  const handleSearch = async (name: string) => {
    setLoading(true);
    setError(null);
    setIsRevealed(true); // Reveal immediately for search results
    setIsFromSearch(true);
    setFeedback({ message: '', type: null });

    try {
      const pokemonData = await getPokemon(name.toLowerCase());
      const speciesData = await getPokemonSpecies(pokemonData.id);
      setPokemon(pokemonData);
      setSpecies(speciesData);
    } catch (err) {
      setError(`Pokemon "${name}" not found.`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGuess = (guess: string) => {
    if (!pokemon) return;

    const isCorrect = guess.toLowerCase().replace(/[^a-z0-9]/g, '') ===
                      pokemon.name.toLowerCase().replace(/[^a-z0-9]/g, '');

    if (isCorrect) {
      setIsRevealed(true);
      setFeedback({ message: `Correct! It's ${pokemon.name}!`, type: 'success' });
      setScore((prev) => ({
        correct: prev.correct + 1,
        total: prev.total + 1,
        streak: prev.streak + 1,
      }));
    } else {
      setFeedback({ message: 'Not quite! Try again.', type: 'error' });
    }
  };

  const handleSkip = () => {
    if (!pokemon) return;
    setIsRevealed(true);
    setFeedback({ message: `It was ${pokemon.name}!`, type: null });
    setScore((prev) => ({
      ...prev,
      total: prev.total + 1,
      streak: 0,
    }));
  };

  if (loading && !pokemon) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pokemon-blue"></div>
        <p className="mt-4 text-pokemon-blue font-bold">Loading Pokemon...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center p-8 bg-red-100 rounded-xl text-red-600">
        <p className="font-bold">{error}</p>
        <button onClick={loadNewPokemon} className="mt-4 btn-pokemon">Retry</button>
      </div>
    );
  }

  const getGeneration = (id: number) => {
    if (id <= 151) return 1;
    if (id <= 251) return 2;
    if (id <= 386) return 3;
    if (id <= 493) return 4;
    if (id <= 649) return 5;
    if (id <= 721) return 6;
    if (id <= 809) return 7;
    if (id <= 905) return 8;
    return 9;
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl flex justify-between items-start mb-4">
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} />
        </div>
        <div className="ml-4">
          <SettingsPanel difficulty={difficulty} setDifficulty={setDifficulty} />
        </div>
      </div>

      <ScoreBoard score={score} />

      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-2xl flex flex-col items-center">
        {pokemon && (
          <PokemonSilhouette
            imageUrl={pokemon.sprites.other['official-artwork'].front_default}
            isRevealed={isRevealed}
            name={pokemon.name}
          />
        )}

        {!isRevealed ? (
          <>
            <GuessInput onGuess={handleGuess} disabled={loading} />

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {!hints.type && (
                <button
                  onClick={() => setHints(prev => ({ ...prev, type: true }))}
                  className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full hover:bg-yellow-200 transition-colors font-bold"
                >
                  <Lightbulb size={12} /> Reveal Type
                </button>
              )}
              {!hints.generation && (
                <button
                  onClick={() => setHints(prev => ({ ...prev, generation: true }))}
                  className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full hover:bg-yellow-200 transition-colors font-bold"
                >
                  <Lightbulb size={12} /> Reveal Gen
                </button>
              )}
              {!hints.firstLetter && (
                <button
                  onClick={() => setHints(prev => ({ ...prev, firstLetter: true }))}
                  className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full hover:bg-yellow-200 transition-colors font-bold"
                >
                  <Lightbulb size={12} /> First Letter
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="flex flex-wrap justify-center gap-2">
                {hints.type && pokemon && (
                  <div className="flex gap-1">
                    {pokemon.types.map(t => (
                      <span key={t.type.name} className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                        {t.type.name}
                      </span>
                    ))}
                  </div>
                )}
                {hints.generation && pokemon && (
                  <span className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                    Gen {getGeneration(pokemon.id)}
                  </span>
                )}
                {hints.firstLetter && pokemon && (
                  <span className="text-[10px] font-bold uppercase bg-gray-100 px-2 py-0.5 rounded text-gray-500">
                    Starts with "{pokemon.name[0].toUpperCase()}"
                  </span>
                )}
              </div>

              <button
                onClick={handleSkip}
                className="text-gray-400 hover:text-gray-600 text-sm font-medium underline"
              >
                Skip / Reveal
              </button>
            </div>
          </>
        ) : (
          <div className="text-center flex flex-col items-center gap-4">
            <div className="animate-bounce-short">
              <button
                onClick={loadNewPokemon}
                className="btn-pokemon-yellow text-xl px-8 py-3"
              >
                Next Pokemon
              </button>
            </div>
            {isFromSearch && (
              <button
                onClick={() => {
                  setIsRevealed(false);
                  setIsFromSearch(false);
                  setFeedback({ message: 'Can you guess it now?', type: null });
                }}
                className="text-pokemon-blue font-bold hover:underline"
              >
                Play This Pokemon
              </button>
            )}
          </div>
        )}

        {feedback.message && (
          <p className={`mt-6 font-bold text-lg ${
            feedback.type === 'success' ? 'text-green-600' :
            feedback.type === 'error' ? 'text-red-600' : 'text-gray-600'
          }`}>
            {feedback.message}
          </p>
        )}
      </div>

      {isRevealed && pokemon && species && (
        <PokemonDetails pokemon={pokemon} species={species} />
      )}
    </div>
  );
};
