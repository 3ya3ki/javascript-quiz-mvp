import type { QuizQuestion } from "@/types/quiz";

type QuestionCardProps = {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedChoice: number | null;
  hasAnswered: boolean;
  isLastQuestion: boolean;
  onSelectChoice: (index: number) => void;
  onNext: () => void;
};

const choiceLabels = ["A", "B", "C", "D"] as const;

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  selectedChoice,
  hasAnswered,
  isLastQuestion,
  onSelectChoice,
  onNext,
}: QuestionCardProps) {
  const isCorrect = selectedChoice === question.answer;

  const getChoiceClassName = (index: number) => {
    const isSelected = selectedChoice === index;
    const isAnswer = question.answer === index;

    if (!hasAnswered) {
      return "border-slate-200 bg-white/90 text-slate-800 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50";
    }

    if (isAnswer) {
      return "border-emerald-500 bg-emerald-100 text-emerald-950 shadow-[0_12px_30px_rgba(16,185,129,0.16)]";
    }

    if (isSelected) {
      return "border-rose-400 bg-rose-100 text-rose-950 shadow-[0_12px_30px_rgba(244,63,94,0.14)]";
    }

    return "border-slate-200 bg-slate-50 text-slate-500";
  };

  const getChoiceHint = (index: number) => {
    if (!hasAnswered) return null;
    if (question.answer === index) return "正解";
    if (selectedChoice === index) return "あなたの回答";
    return null;
  };

  return (
    <section className="enter-pop rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur sm:p-8">
      <div className="inline-flex rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-600">
        問題 {questionNumber} / {totalQuestions}
      </div>

      <h2 className="mt-5 whitespace-pre-line text-2xl font-black leading-relaxed text-slate-900 sm:text-3xl">
        {question.question}
      </h2>

      <div className="mt-6 grid gap-3">
        {question.choices.map((choice, index) => {
          const hint = getChoiceHint(index);

          return (
            <button
              key={`${question.id}-${choice}`}
              type="button"
              onClick={() => onSelectChoice(index)}
              disabled={hasAnswered}
              aria-pressed={selectedChoice === index}
              className={`flex min-h-[84px] w-full items-center justify-between gap-4 rounded-[1.5rem] border-2 px-4 py-4 text-left transition duration-200 sm:px-5 sm:py-5 ${getChoiceClassName(index)}`}
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-900/5 text-sm font-black">
                  {choiceLabels[index]}
                </span>
                <span className="text-base font-bold leading-6 sm:text-lg">
                  {choice}
                </span>
              </div>

              {hint && (
                <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-black">
                  {hint}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`enter-pop mt-6 rounded-[1.5rem] border px-5 py-4 ${
            isCorrect
              ? "border-emerald-200 bg-emerald-50"
              : "border-rose-200 bg-rose-50"
          }`}
        >
          <p
            className={`font-display text-xl font-black ${
              isCorrect ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {isCorrect ? "正解です！" : "今回はここを覚えよう"}
          </p>
          <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700 sm:text-base">
            {question.explanation}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={onNext}
        disabled={!hasAnswered}
        className={`mt-6 w-full rounded-[1.75rem] px-6 py-4 text-lg font-black text-white transition focus:outline-none ${
          hasAnswered
            ? "bg-slate-900 shadow-[0_18px_40px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:bg-slate-800 focus:ring-4 focus:ring-slate-200"
            : "cursor-not-allowed bg-slate-300"
        }`}
      >
        {isLastQuestion ? "結果を見る" : "次の問題へ"}
      </button>
    </section>
  );
}
