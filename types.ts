
export interface Equation {
  minuend: number;
  subtrahend: number;
}

export interface Result extends Equation {
  userAnswer: number;
  isCorrect: boolean;
}

export enum GameState {
  Idle = 'IDLE',
  InProgress = 'IN_PROGRESS',
  Completed = 'COMPLETED',
}

export interface HighScore {
  time: number;
  date: number;
}
