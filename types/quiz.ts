export type QuizQuestion = {
  id: number;
  question: string;
  choices: [string, string, string, string];
  answer: number;
  explanation: string;
};

export type QuizPhase = "start" | "playing" | "result";
