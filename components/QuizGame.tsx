"use client";

import { useState } from "react";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { ResultScreen } from "@/components/ResultScreen";
import { StartScreen } from "@/components/StartScreen";
import { questions } from "@/data/questions";
import type { QuizPhase } from "@/types/quiz";

export function QuizGame() {
  const totalQuestions = questions.length;
  const [phase, setPhase] = useState<QuizPhase>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const resetGame = () => {
    setCurrentIndex(0);
    setSelectedChoice(null);
    setHasAnswered(false);
    setScore(0);
  };

  const handleStart = () => {
    resetGame();
    setPhase("playing");
  };

  const handleSelectChoice = (choiceIndex: number) => {
    if (hasAnswered) return;

    setSelectedChoice(choiceIndex);
    setHasAnswered(true);

    if (choiceIndex === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!hasAnswered) return;

    const isLastQuestion = currentIndex === totalQuestions - 1;

    if (isLastQuestion) {
      setPhase("result");
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedChoice(null);
    setHasAnswered(false);
  };

  const handleRetry = () => {
    resetGame();
    setPhase("start");
  };

  return (
    <section className="w-full max-w-3xl">
      {phase === "start" && (
        <StartScreen totalQuestions={totalQuestions} onStart={handleStart} />
      )}

      {phase === "playing" && (
        <div className="space-y-4">
          <ProgressBar current={currentIndex + 1} total={totalQuestions} />
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentIndex + 1}
            totalQuestions={totalQuestions}
            selectedChoice={selectedChoice}
            hasAnswered={hasAnswered}
            isLastQuestion={currentIndex === totalQuestions - 1}
            onSelectChoice={handleSelectChoice}
            onNext={handleNext}
          />
        </div>
      )}

      {phase === "result" && (
        <ResultScreen
          score={score}
          totalQuestions={totalQuestions}
          onRetry={handleRetry}
        />
      )}
    </section>
  );
}
