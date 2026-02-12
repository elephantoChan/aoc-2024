import React, { useState, useEffect, useRef } from 'react';
import { Search, History, X } from 'lucide-react';
import { getAllPokemonNames } from '../services/api';
import { capitalize } from '../utils/format';

interface SearchBarProps {
  onSearch: (name: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<{ name: string, id: number }[]>([]);
  const [allPokemon, setAllPokemon] = useState<{ name: string, id: number }[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [history, setHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem('search-history');
    return saved ? JSON.parse(saved) : [];
  });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadAll() {
      try {
        const data = await getAllPokemonNames();
        setAllPokemon(data);
      } catch (err) {
        console.error('Failed to load pokemon list', err);
      }
    }
    loadAll();
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.length > 1) {
      const filtered = allPokemon
        .filter(p => p.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
    }
  }, [query, allPokemon]);

  const handleSearch = (name: string) => {
    onSearch(name);
    setQuery('');
    setShowSuggestions(false);

    const newHistory = [name, ...history.filter(h => h !== name)].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem('search-history', JSON.stringify(newHistory));
  };

  return (
    <div className="relative w-full max-w-md mx-auto mb-8" ref={wrapperRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-10 py-2 border-2 border-pokemon-blue/30 rounded-xl bg-white focus:ring-pokemon-yellow focus:border-pokemon-yellow outline-none transition-all"
          placeholder="Search Pokemon by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 1 && setShowSuggestions(true)}
        />
        {query && (
          <button
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
            onClick={() => setQuery('')}
          >
            <X size={18} className="text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          {suggestions.map(p => (
            <button
              key={p.id}
              className="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center gap-3 transition-colors"
              onClick={() => handleSearch(p.name)}
            >
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-400">
                #{p.id}
              </div>
              <span className="font-medium text-gray-700">{capitalize(p.name)}</span>
            </button>
          ))}
        </div>
      )}

      {!query && history.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2 justify-center">
          <div className="flex items-center gap-1 text-gray-400 mr-1">
            <History size={14} />
            <span className="text-[10px] uppercase font-bold">History:</span>
          </div>
          {history.map(h => (
            <button
              key={h}
              onClick={() => handleSearch(h)}
              className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-600 px-2 py-1 rounded-md transition-colors"
            >
              {capitalize(h)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
