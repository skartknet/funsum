
import React from 'react';
import type { Result } from '../types';
import { CheckIcon, CrossIcon } from './icons';

interface ResultsScreenProps {
  results: Result[];
  totalTime: number;
  onPlayAgain: () => void;
  bestTime: number | null;
  isNewBestTime: boolean;
  isTestPassed: boolean;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ results, totalTime, onPlayAgain, bestTime, isNewBestTime, isTestPassed }) => {
  const correctAnswers = results.filter(r => r.isCorrect).length;
  const incorrectAnswers = results.length - correctAnswers;

  const renderResultMessage = () => {
    if (isTestPassed) {
      return (
        <h1 className="text-4xl font-bold text-green-600">
          All answers correct! Well done!! 🎉
        </h1>
      );
    }

    const responseText = incorrectAnswers === 1 ? 'answer' : 'answers';
    const headerText = incorrectAnswers < 3
      ? `You had ${incorrectAnswers} wrong ${responseText}, but you were so close!! Keep it up! 🦄`
      : `There were ${incorrectAnswers} ${responseText} incorrect. Try again, you can do it! 🦾`;

    return (
      <h1 className="text-3xl font-bold text-red-600">
        {headerText}
      </h1>
    );
  };

  return (
    <div className="w-full max-w-2xl p-8 bg-white rounded-2xl shadow-2xl animate-fade-in-up">
      <div className="text-center mb-8">
        {renderResultMessage()}
        <p className="text-2xl mt-4 text-gray-700">
          You scored <span className={`font-bold ${isTestPassed ? 'text-green-500' : 'text-red-500'}`}>{correctAnswers}</span> out of {results.length}!
        </p>

        {isTestPassed && (
          <div className="mt-2">
            <p className="text-lg text-gray-500">
              Total time: <span className="font-bold">{totalTime} seconds</span>
            </p>

            {isNewBestTime ? (
              <div className="mt-4 text-2xl font-bold text-yellow-500 flex items-center justify-center animate-fade-in">
                <span className="mr-2 text-3xl">🏆</span> New Best Time!
              </div>
            ) : (
              bestTime && (
                <p className="text-lg mt-1 text-gray-500">
                  Best Time: <span className="font-bold">{bestTime} seconds</span>
                </p>
              )
            )}
          </div>
        )}
      </div>

      <div className="max-h-80 overflow-y-auto pr-4 space-y-2 mb-8 border-t border-b py-4">
        {results.map((result, index) => (
          <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${result.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
            <div className="flex items-center space-x-4">
              <span className="font-mono text-xl text-gray-500 w-8 text-right">{index + 1}.</span>
              <p className="text-xl font-medium text-gray-800">
                {result.minuend} - {result.subtrahend} = <span className={`font-bold ${result.isCorrect ? 'text-green-600' : 'text-red-600'}`}>{result.userAnswer}</span>
                {!result.isCorrect && <span className="text-sm font-normal text-gray-500"> (Correct: {result.minuend - result.subtrahend})</span>}
              </p>
            </div>
            {result.isCorrect ? <CheckIcon /> : <CrossIcon />}
          </div>
        ))}
      </div>

      <button
        onClick={onPlayAgain}
        className="w-full py-4 bg-blue-500 text-white font-bold text-xl rounded-lg shadow-lg hover:bg-blue-600 transform hover:scale-105 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        Play Again
      </button>
    </div>
  );
};
