
import React, { useState, useEffect, useRef } from 'react';
import type { Equation } from '../types';

interface QuestionCardProps {
  question: Equation;
  questionNumber: number;
  totalQuestions: number;
  onSubmitAnswer: (answer: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, questionNumber, totalQuestions, onSubmitAnswer }) => {
  const [answer, setAnswer] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAnswer('');
    inputRef.current?.focus();
  }, [question]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setAnswer(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() !== '') {
      onSubmitAnswer(parseInt(answer, 10));
    }
  };

  const isNextDisabled = answer.trim() === '';

  return (
    <div className="w-full max-w-lg p-8 space-y-8 bg-white rounded-2xl shadow-2xl animate-fade-in">
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-500">Question {questionNumber} / {totalQuestions}</p>
        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
          <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}></div>
        </div>
      </div>
      
      <div className="flex items-center justify-center text-6xl font-bold text-gray-800 space-x-6 p-6 bg-blue-50 rounded-lg">
        <span>{question.minuend}</span>
        <span className="text-blue-500">-</span>
        <span>{question.subtrahend}</span>
        <span className="text-blue-500">=</span>
        <span className="text-gray-400">?</span>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          ref={inputRef}
          type="tel"
          value={answer}
          onChange={handleInputChange}
          className="w-full p-4 text-4xl text-center font-bold border-4 border-gray-300 rounded-lg focus:border-blue-500 focus:ring-blue-500 transition-colors"
          placeholder="Answer"
          autoFocus
        />
        <button
          type="submit"
          disabled={isNextDisabled}
          className={`w-full py-4 text-2xl font-bold text-white rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:scale-105
            ${isNextDisabled 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-green-500 hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-300'}`}
        >
          Next
        </button>
      </form>
    </div>
  );
};
