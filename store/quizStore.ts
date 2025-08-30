import { create } from "zustand";

interface Option {
  _id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  _id: string;
  text: string;
  optionOrdering: Option[];
  questionInfo: {
    option: string; // this is the correct option ID
    solution: string;
  };
};

interface QuizState {
  subject: string;
  numQuestions: number;
  questions: Question[];
  current: number;
  score: number;
  incorrectAttempts: number;
  setQuiz: (s: string, n: number, q: Question[]) => void;
  answer: (correct: boolean) => void;
  next: () => void;
  reset: () => void;
}

export const useQuizStore = create<QuizState>((set) => ({
  subject: "",
  numQuestions: 0,
  questions: [],
  current: 0,
  score: 0,
  incorrectAttempts: 0,
  setQuiz: (subject, num, qs) =>
    set({ subject, numQuestions: num, questions: qs, current: 0, score: 0, incorrectAttempts: 0 }),
  answer: (correct) =>
    set((state) => ({
      score: correct ? state.score + 1 : state.score,
      incorrectAttempts: correct ? state.incorrectAttempts : state.incorrectAttempts + 1,
    })),
  next: () => set((s) => ({ current: s.current + 1 })),
  reset: () => set({ subject: "", numQuestions: 0, questions: [], current: 0, score: 0, incorrectAttempts: 0 }),
}));
