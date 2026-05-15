type StartScreenProps = {
  totalQuestions: number;
  onStart: () => void;
};

export function StartScreen({
  totalQuestions,
  onStart,
}: StartScreenProps) {
  return (
    <section className="enter-pop rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.12)] backdrop-blur sm:p-8">
      <div className="inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-black text-sky-700">
        JavaScript基礎クイズ
      </div>

      <h1 className="font-display mt-5 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
        まずは10問、
        <br />
        楽しく手を動かして学ぼう
      </h1>

      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
        初学者向けのJavaScript基礎を、4択クイズでテンポよく確認できます。
        回答するとすぐに正誤と解説が見られるので、間違えても学習を止めずに進められます。
      </p>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-[1.5rem] bg-amber-50 p-4">
          <p className="font-display text-2xl font-black text-amber-700">
            {totalQuestions}問
          </p>
          <p className="mt-1 text-sm font-bold text-amber-900">
            短く集中して学べる
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-emerald-50 p-4">
          <p className="font-display text-2xl font-black text-emerald-700">
            4択
          </p>
          <p className="mt-1 text-sm font-bold text-emerald-900">
            迷いにくく始めやすい
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-sky-50 p-4">
          <p className="font-display text-2xl font-black text-sky-700">
            即解説
          </p>
          <p className="mt-1 text-sm font-bold text-sky-900">
            間違いもその場で理解
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="mt-8 w-full rounded-[1.75rem] bg-sky-600 px-6 py-4 text-lg font-black text-white shadow-[0_18px_40px_rgba(2,132,199,0.32)] transition hover:-translate-y-0.5 hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
      >
        クイズ開始
      </button>

      <p className="mt-4 text-center text-sm text-slate-500">
        1問ずつ、落ち着いて進めれば大丈夫です。
      </p>
    </section>
  );
}
