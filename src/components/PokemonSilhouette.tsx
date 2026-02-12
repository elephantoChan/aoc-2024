import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface PokemonSilhouetteProps {
  imageUrl: string;
  isRevealed: boolean;
  name: string;
}

export const PokemonSilhouette: React.FC<PokemonSilhouetteProps> = ({ imageUrl, isRevealed, name }) => {
  return (
    <div className="relative flex justify-center items-center h-64 w-64 mx-auto mb-8 bg-white rounded-full shadow-inner p-8">
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={isRevealed ? name : "Unknown Pokemon"}
          className={cn(
            "w-full h-full object-contain transition-all duration-500 ease-in-out",
            isRevealed ? "pokemon-revealed" : "pokemon-silhouette"
          )}
          onDragStart={(e) => e.preventDefault()}
        />
      ) : (
        <div className="animate-pulse bg-gray-200 rounded-full w-full h-full"></div>
      )}
    </div>
  );
};
