import React, { useState } from 'react';

interface GuessInputProps {
  onGuess: (guess: string) => void;
  disabled: boolean;
}

export const GuessInput: React.FC<GuessInputProps> = ({ onGuess, disabled }) => {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onGuess(value.trim());
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto">
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder="Who's that Pokemon?"
          className="flex-1 px-4 py-2 border-2 border-pokemon-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-pokemon-yellow disabled:bg-gray-100 disabled:border-gray-300"
          autoFocus
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className="btn-pokemon"
        >
          Guess
        </button>
      </div>
    </form>
  );
};
