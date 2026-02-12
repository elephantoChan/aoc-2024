import React from 'react';

interface ScoreBoardProps {
  score: {
    correct: number;
    total: number;
    streak: number;
  };
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score }) => {
  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md w-full max-w-md mx-auto mb-6">
      <div className="text-center">
        <p className="text-gray-500 text-sm uppercase font-bold tracking-wider">Score</p>
        <p className="text-2xl font-black text-pokemon-blue">{score.correct} / {score.total}</p>
      </div>
      <div className="h-10 w-px bg-gray-200"></div>
      <div className="text-center">
        <p className="text-gray-500 text-sm uppercase font-bold tracking-wider">Streak</p>
        <p className="text-2xl font-black text-pokemon-red">{score.streak}</p>
      </div>
      <div className="h-10 w-px bg-gray-200"></div>
      <div className="text-center">
        <p className="text-gray-500 text-sm uppercase font-bold tracking-wider">Accuracy</p>
        <p className="text-2xl font-black text-green-500">
          {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%
        </p>
      </div>
    </div>
  );
};
