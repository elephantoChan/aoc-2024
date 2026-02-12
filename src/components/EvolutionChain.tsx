import React, { useEffect, useState } from 'react';
import { getEvolutionChain } from '../services/api';
import { EvolutionChain as EvolutionChainType } from '../types/pokemon';
import { capitalize } from '../utils/format';

interface EvolutionChainProps {
  url: string;
  currentPokemonName: string;
}

export const EvolutionChain: React.FC<EvolutionChainProps> = ({ url, currentPokemonName }) => {
  const [chain, setChain] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadChain() {
      try {
        const data: EvolutionChainType = await getEvolutionChain(url);

        // Simplified recursive function to get all evolution names
        const getEvolutions = (node: any): any[] => {
          const evos = [{
            name: node.species.name,
            id: node.species.url.split('/').filter(Boolean).pop(),
          }];

          if (node.evolves_to && node.evolves_to.length > 0) {
            // For simplicity, we'll just handle up to 3 stages but can have multiple branches at each stage
            node.evolves_to.forEach((next: any) => {
              evos.push(...getEvolutions(next));
            });
          }
          return evos;
        };

        // To avoid deep trees, we'll just get unique ones for now
        const allEvos = getEvolutions(data.chain);
        const uniqueEvos = Array.from(new Map(allEvos.map(item => [item.name, item])).values());

        setChain(uniqueEvos);
      } catch (err) {
        console.error('Failed to load evolution chain', err);
      } finally {
        setLoading(false);
      }
    }
    loadChain();
  }, [url]);

  if (loading) return <div className="animate-pulse h-20 bg-gray-100 rounded-lg"></div>;

  return (
    <div className="mt-6">
      <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Evolution Chain</h4>
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {chain.map((evo, index) => (
          <React.Fragment key={evo.name}>
            <div className={`px-4 py-2 rounded-full border-2 ${
              evo.name === currentPokemonName
                ? 'border-pokemon-blue bg-pokemon-blue text-white'
                : 'border-gray-200 bg-gray-50 text-gray-600'
            }`}>
              <p className="font-bold text-sm">{capitalize(evo.name)}</p>
            </div>
            {index < chain.length - 1 && (
              <span className="text-gray-400">→</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
