
import React from 'react';
import type { HighScore } from '../types';

interface StartScreenProps {
  onStart: () => void;
  leaderboard: HighScore[];
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, leaderboard }) => {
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

      {leaderboard.length > 0 && (
        <div className="mt-12 w-full p-6 bg-white rounded-2xl shadow-2xl">
          <h2 className="text-3xl font-bold text-blue-600 mb-4 text-center">🏆 Leaderboard 🏆</h2>
          <ol className="space-y-3">
            {leaderboard.map((score, index) => (
              <li
                key={score.date}
                className="flex items-center justify-between bg-yellow-50 p-3 rounded-lg shadow-inner animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="font-bold text-lg text-gray-700 w-8 text-center">{index + 1}.</span>
                <span className="text-2xl font-bold text-yellow-600">{score.time}s</span>
                <span className="text-lg text-gray-600">{new Date(score.date).toLocaleDateString()}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
