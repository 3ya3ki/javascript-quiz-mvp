import { QuizGame } from "@/components/QuizGame";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-6 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="float-slow absolute left-[-2rem] top-10 h-32 w-32 rounded-full bg-amber-200/70 blur-3xl sm:h-44 sm:w-44" />
        <div className="absolute right-[-1rem] top-24 h-28 w-28 rounded-full bg-sky-200/70 blur-3xl sm:h-40 sm:w-40" />
        <div className="float-slow absolute bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl sm:h-56 sm:w-56" />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-4xl items-center justify-center">
        <QuizGame />
      </div>
    </main>
  );
}
