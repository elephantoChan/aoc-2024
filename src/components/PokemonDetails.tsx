import React from 'react';
import { Pokemon, PokemonSpecies } from '../types/pokemon';
import { capitalize, formatHeight, formatWeight, TYPE_COLORS } from '../utils/format';
import { EvolutionChain } from './EvolutionChain';
import { Sword, Shield, Zap, Heart, ShieldAlert, BarChart3 } from 'lucide-react';

interface PokemonDetailsProps {
  pokemon: Pokemon;
  species: PokemonSpecies;
}

const StatIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'hp': return <Heart size={16} className="text-red-500" />;
    case 'attack': return <Sword size={16} className="text-orange-500" />;
    case 'defense': return <Shield size={16} className="text-blue-500" />;
    case 'special-attack': return <Zap size={16} className="text-purple-500" />;
    case 'special-defense': return <ShieldAlert size={16} className="text-green-500" />;
    case 'speed': return <Zap size={16} className="text-yellow-500" />;
    default: return <BarChart3 size={16} />;
  }
};

export const PokemonDetails: React.FC<PokemonDetailsProps> = ({ pokemon, species }) => {
  const flavorText = species.flavor_text_entries
    .find(entry => entry.language.name === 'en')
    ?.flavor_text.replace(/\f/g, ' ');

  const genus = species.genera.find(g => g.language.name === 'en')?.genus;

  const totalStats = pokemon.stats.reduce((acc, stat) => acc + stat.base_stat, 0);

  return (
    <div className="w-full bg-white rounded-3xl shadow-xl overflow-hidden mt-8 animate-fade-in">
      <div className="bg-gradient-to-r from-pokemon-blue to-pokemon-darkblue p-6 text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-pokemon-yellow font-bold">#{pokemon.id.toString().padStart(3, '0')}</p>
            <h2 className="text-3xl font-black tracking-tight">{capitalize(pokemon.name)}</h2>
            <p className="text-blue-100 italic">{genus}</p>
          </div>
          <div className="flex gap-2">
            {pokemon.types.map(t => (
              <span
                key={t.type.name}
                className={`${TYPE_COLORS[t.type.name]} px-3 py-1 rounded-full text-xs font-bold uppercase border border-white/20 shadow-sm`}
              >
                {t.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6">
        {flavorText && (
          <div className="mb-6 p-4 bg-gray-50 rounded-xl border-l-4 border-pokemon-yellow">
            <p className="text-gray-700 leading-relaxed italic">"{flavorText}"</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Base Stats</h4>
            <div className="space-y-3">
              {pokemon.stats.map(stat => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <StatIcon name={stat.stat.name} />
                      <span className="text-xs font-bold text-gray-600 uppercase">{stat.stat.name.replace('-', ' ')}</span>
                    </div>
                    <span className="text-sm font-bold">{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-pokemon-blue h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${Math.min(100, (stat.base_stat / 255) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
              <div className="pt-2 flex justify-between items-center border-t border-gray-100">
                <span className="text-xs font-bold text-gray-600 uppercase">Total</span>
                <span className="text-sm font-black text-pokemon-blue">{totalStats}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Profile</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Height</p>
                  <p className="font-bold text-sm">{formatHeight(pokemon.height)}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Weight</p>
                  <p className="font-bold text-sm">{formatWeight(pokemon.weight)}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Capture Rate</p>
                  <p className="font-bold text-sm">{Math.round((species.capture_rate / 255) * 100)}%</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Gender Ratio</p>
                  <p className="font-bold text-sm">
                    {species.gender_rate === -1 ? 'Genderless' : (
                      <span className="flex gap-2">
                        <span className="text-blue-500">♂ {((8 - species.gender_rate) / 8 * 100)}%</span>
                        <span className="text-pink-500">♀ {(species.gender_rate / 8 * 100)}%</span>
                      </span>
                    )}
                  </p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Base XP</p>
                  <p className="font-bold text-sm">{pokemon.base_experience}</p>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase font-bold">Egg Groups</p>
                  <p className="font-bold text-[10px] leading-tight">
                    {species.egg_groups.map(g => capitalize(g.name)).join(', ')}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Abilities</h4>
              <div className="flex flex-wrap gap-2">
                {pokemon.abilities.map(a => (
                  <span
                    key={a.ability.name}
                    className={`px-3 py-1 rounded-lg text-xs font-medium border ${
                      a.is_hidden ? 'border-pokemon-yellow bg-yellow-50 text-yellow-700' : 'border-gray-200 bg-gray-50 text-gray-700'
                    }`}
                  >
                    {capitalize(a.ability.name)}
                    {a.is_hidden && <span className="ml-1 text-[10px] opacity-70">(Hidden)</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <EvolutionChain url={species.evolution_chain.url} currentPokemonName={pokemon.name} />
      </div>
    </div>
  );
};
