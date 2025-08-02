
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { GameState } from './types';
import type { Equation, Result, HighScore } from './types';
import { TOTAL_QUESTIONS, LEADERBOARD_SIZE } from './constants';
import { StartScreen } from './components/StartScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';

const LEADERBOARD_KEY = 'subtractionFunLeaderboard';

const getHighScores = (): HighScore[] => {
  try {
    const scoresJSON = localStorage.getItem(LEADERBOARD_KEY);
    return scoresJSON ? JSON.parse(scoresJSON) : [];
  } catch (error) {
    console.error("Failed to parse high scores from localStorage", error);
    return [];
  }
};

const saveHighScores = (scores: HighScore[]) => {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores));
  } catch (error) {
    console.error("Failed to save high scores to localStorage", error);
  }
};


const generateEquations = (): Equation[] => {
  const equations: Equation[] = [];
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const minuend = Math.floor(Math.random() * 19) + 2; // 2 to 20
    const subtrahend = Math.floor(Math.random() * (minuend + 1)); // 0 to minuend
    equations.push({ minuend, subtrahend });
  }
  return equations;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Idle);
  const [questions, setQuestions] = useState<Equation[]>([]);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [endTime, setEndTime] = useState<number>(0);
  const [highScores, setHighScores] = useState<HighScore[]>([]);

  useEffect(() => {
    setHighScores(getHighScores());
  }, []);

  const handleStart = useCallback(() => {
    setQuestions(generateEquations());
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setStartTime(Date.now());
    setGameState(GameState.InProgress);
  }, []);

  const handleSubmitAnswer = useCallback((answer: number) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);

    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      const finishTime = Date.now();
      setEndTime(finishTime);
      setGameState(GameState.Completed);
      
      const totalTime = Math.round((finishTime - startTime) / 1000);

      // Check if all answers are correct before saving score
      const finalResults: Result[] = questions.map((q, i) => ({
        ...q,
        userAnswer: newAnswers[i],
        isCorrect: q.minuend - q.subtrahend === newAnswers[i],
      }));
      
      const correctAnswers = finalResults.filter(r => r.isCorrect).length;

      if (correctAnswers === TOTAL_QUESTIONS) {
        const newScore: HighScore = { time: totalTime, date: finishTime };

        const updatedScores = [...getHighScores(), newScore]
          .sort((a, b) => a.time - b.time)
          .slice(0, LEADERBOARD_SIZE);
        
        saveHighScores(updatedScores);
        setHighScores(updatedScores);
      }
    }
  }, [currentQuestionIndex, userAnswers, startTime, questions]);
  
  const handlePlayAgain = useCallback(() => {
    setGameState(GameState.Idle);
  }, []);

  const results: Result[] = useMemo(() => {
    if (gameState !== GameState.Completed) return [];
    return questions.map((q, i) => ({
      ...q,
      userAnswer: userAnswers[i],
      isCorrect: q.minuend - q.subtrahend === userAnswers[i],
    }));
  }, [gameState, questions, userAnswers]);

  const totalTime = useMemo(() => Math.round((endTime - startTime) / 1000), [startTime, endTime]);

  const renderContent = () => {
    switch (gameState) {
      case GameState.InProgress:
        return (
          <QuestionCard
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={TOTAL_QUESTIONS}
            onSubmitAnswer={handleSubmitAnswer}
          />
        );
      case GameState.Completed:
        const bestTime = highScores.length > 0 ? highScores[0].time : null;
        const isTestPassed = results.every(r => r.isCorrect);
        const isNewBestTime = isTestPassed && highScores.length > 0 && highScores[0].time === totalTime && highScores[0].date === endTime;
        return (
          <ResultsScreen
            results={results}
            totalTime={totalTime}
            onPlayAgain={handlePlayAgain}
            bestTime={bestTime}
            isNewBestTime={isNewBestTime}
            isTestPassed={isTestPassed}
          />
        );
      case GameState.Idle:
      default:
        return <StartScreen onStart={handleStart} highScores={highScores} />;
    }
  };

  return (
    <main className="bg-blue-100 min-h-screen flex flex-col items-center justify-center font-sans p-4">
      <div className="relative w-full max-w-2xl flex items-center justify-center">
        {renderContent()}
      </div>
       <footer className="text-center text-gray-500 mt-8">
        <p>A fun subtraction game built with React & Tailwind CSS.</p>
      </footer>
    </main>
  );
};

export default App;