type ResultScreenProps = {
  score: number;
  totalQuestions: number;
  onRetry: () => void;
};

function getFeedback(accuracy: number) {
  if (accuracy >= 90) {
    return {
      title: "すばらしい理解度です",
      message:
        "基礎がかなり安定しています。この調子で配列や関数を実際に書く練習へ進むと、定着がさらに早くなります。",
    };
  }

  if (accuracy >= 70) {
    return {
      title: "とても良いペースです",
      message:
        "基礎の土台はしっかりできています。間違えた問題の解説を見直して、もう1回挑戦すると理解がぐっと深まります。",
    };
  }

  if (accuracy >= 50) {
    return {
      title: "ここから伸びる段階です",
      message:
        "`const / let`、配列の添字、`===` の違いを重点的に復習するとかなり前進できます。",
    };
  }

  return {
    title: "最初の一歩として十分です",
    message:
      "最初は間違えて当然です。正誤と解説を見ながら繰り返すだけでも、JavaScriptの基本用語にかなり慣れていけます。",
  };
}

export function ResultScreen({
  score,
  totalQuestions,
  onRetry,
}: ResultScreenProps) {
  const accuracy = Math.round((score / totalQuestions) * 100);
  const feedback = getFeedback(accuracy);

  return (
    <section className="enter-pop rounded-[2rem] border border-white/70 bg-white/90 p-6 text-center shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur sm:p-8">
      <div className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-black text-amber-700">
        結果発表
      </div>

      <h2 className="font-display mt-5 text-4xl font-black text-slate-900 sm:text-5xl">
        おつかれさまでした
      </h2>

      <div className="mx-auto mt-6 flex h-40 w-40 items-center justify-center rounded-full bg-[radial-gradient(circle_at_top,#fef3c7_0%,#fcd34d_35%,#34d399_100%)] p-2 shadow-[0_20px_50px_rgba(251,191,36,0.28)]">
        <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-white/92">
          <span className="font-display text-5xl font-black text-slate-900">
            {score}
          </span>
          <span className="mt-1 text-sm font-black text-slate-500">
            / {totalQuestions} 正解
          </span>
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] bg-slate-50 p-5">
        <p className="text-sm font-black tracking-wide text-slate-500">
          正答率
        </p>
        <p className="font-display mt-1 text-4xl font-black text-slate-900">
          {accuracy}%
        </p>
        <div className="mt-4 h-4 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#22c55e_0%,#38bdf8_100%)] transition-all duration-700"
            style={{ width: `${accuracy}%` }}
          />
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] border border-sky-100 bg-sky-50 p-5 text-left">
        <p className="font-display text-xl font-black text-sky-800">
          {feedback.title}
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-700 sm:text-base">
          {feedback.message}
        </p>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 w-full rounded-[1.75rem] bg-sky-600 px-6 py-4 text-lg font-black text-white shadow-[0_18px_40px_rgba(2,132,199,0.28)] transition hover:-translate-y-0.5 hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
      >
        もう一度遊ぶ
      </button>
    </section>
  );
}
