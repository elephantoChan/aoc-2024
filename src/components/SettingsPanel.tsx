import React from 'react';
import { Settings, Check } from 'lucide-react';

interface SettingsPanelProps {
  difficulty: 'easy' | 'medium' | 'hard';
  setDifficulty: (d: 'easy' | 'medium' | 'hard') => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ difficulty, setDifficulty }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const options: { id: 'easy' | 'medium' | 'hard', label: string, desc: string }[] = [
    { id: 'easy', label: 'Gen 1', desc: 'Pokemon 1-151' },
    { id: 'medium', label: 'Gen 1-3', desc: 'Pokemon 1-386' },
    { id: 'hard', label: 'All Gens', desc: 'Pokemon 1-1010+' },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors text-gray-600"
        title="Settings"
      >
        <Settings size={20} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
          <div className="p-4 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-700">Difficulty / Gen</h3>
          </div>
          <div className="p-2">
            {options.map(opt => (
              <button
                key={opt.id}
                onClick={() => {
                  setDifficulty(opt.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left p-3 rounded-xl flex justify-between items-center transition-colors ${
                  difficulty === opt.id ? 'bg-pokemon-blue/10 text-pokemon-blue' : 'hover:bg-gray-50 text-gray-600'
                }`}
              >
                <div>
                  <p className="font-bold text-sm">{opt.label}</p>
                  <p className="text-[10px] opacity-70">{opt.desc}</p>
                </div>
                {difficulty === opt.id && <Check size={16} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
