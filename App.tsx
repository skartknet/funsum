
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { GameState } from './types';
import type { Equation, Result, HighScore } from './types';
import { TOTAL_QUESTIONS, LEADERBOARD_SIZE } from './constants';
import { StartScreen } from './components/StartScreen';
import { QuestionCard } from './components/QuestionCard';
import { ResultsScreen } from './components/ResultsScreen';

const LEADERBOARD_KEY = 'subtractionFunLeaderboard';

const getLeaderboard = (): HighScore[] => {
  try {
    const leaderboardJSON = localStorage.getItem(LEADERBOARD_KEY);
    if (!leaderboardJSON) return [];
    const scores = JSON.parse(leaderboardJSON);
    return Array.isArray(scores) ? scores : [];
  } catch (error) {
    console.error("Failed to parse leaderboard from localStorage", error);
    return [];
  }
};

const saveLeaderboard = (scores: HighScore[]) => {
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores));
  } catch (error) {
    console.error("Failed to save leaderboard to localStorage", error);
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
  const [leaderboard, setLeaderboard] = useState<HighScore[]>([]);
  const [isNewBestTime, setIsNewBestTime] = useState(false);

  useEffect(() => {
    setLeaderboard(getLeaderboard());
  }, []);

  const handleStart = useCallback(() => {
    setQuestions(generateEquations());
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
    setStartTime(Date.now());
    setIsNewBestTime(false);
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

      const finalResults: Result[] = questions.map((q, i) => ({
        ...q,
        userAnswer: newAnswers[i],
        isCorrect: q.minuend - q.subtrahend === newAnswers[i],
      }));
      
      const isTestPassed = finalResults.every(r => r.isCorrect);

      if (isTestPassed) {
        const oldBestTime = leaderboard.length > 0 ? leaderboard[0].time : null;
        if (!oldBestTime || totalTime < oldBestTime) {
            setIsNewBestTime(true);
        }

        const newScore: HighScore = { time: totalTime, date: finishTime };
        const updatedLeaderboard = [...leaderboard, newScore]
            .sort((a, b) => a.time - b.time)
            .slice(0, LEADERBOARD_SIZE);
        
        saveLeaderboard(updatedLeaderboard);
        setLeaderboard(updatedLeaderboard);
      }
    }
  }, [currentQuestionIndex, userAnswers, startTime, questions, leaderboard]);
  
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
        const bestTime = leaderboard.length > 0 ? leaderboard[0].time : null;
        const isTestPassed = results.every(r => r.isCorrect);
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
        return <StartScreen onStart={handleStart} leaderboard={leaderboard} />;
    }
  };

  return (
    <main className="bg-blue-100 min-h-screen flex flex-col items-center justify-start font-sans p-4 pt-8">
      <div className="relative w-full max-w-2xl flex items-center justify-center">
        {renderContent()}
      </div>       
    </main>
  );
};

export default App;
