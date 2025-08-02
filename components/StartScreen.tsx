
import React from 'react';
import type { HighScore } from '../types';

interface StartScreenProps {
  onStart: () => void;
  highScores: HighScore[];
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, highScores }) => {
  return (
    <div className="flex flex-col items-center justify-center max-w-md w-full animate-fade-in-up">
      <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-2xl w-full">
        <h1 className="text-5xl font-bold text-blue-600 mb-4">Subtraction Fun!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Ready to practice your subtraction skills? You'll get 20 questions.
        </p>
        <button
          onClick={onStart}
          className="px-12 py-4 bg-green-500 text-white font-bold text-2xl rounded-lg shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-green-300"
        >
          Start Test
        </button>
      </div>

      {highScores.length > 0 && (
        <div className="mt-12 w-full p-6 bg-white rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold text-blue-600 mb-4 text-center">🏆 Leaderboard 🏆</h2>
          <ol className="space-y-3">
            {highScores.map((score, index) => (
              <li key={score.date} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg shadow-inner">
                <div className="flex items-center font-bold text-xl">
                    <span className="w-8 text-center text-yellow-500">{index + 1}.</span>
                </div>
                <span className="text-xl text-gray-700 font-semibold">{score.time}s</span>
                <span className="text-sm text-gray-500">{new Date(score.date).toLocaleDateString()}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
