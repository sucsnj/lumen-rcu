export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-rose-700 uppercase dark:text-rose-300">
          Cuidado pessoal
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-stone-900 dark:text-stone-50 sm:text-6xl">
          Lúmen
        </h1>
        <p className="mt-5 text-lg leading-8 text-stone-600 dark:text-stone-300">
          Acompanhamento de rotina, ciclos e bem-estar
        </p>
        <div className="mx-auto mt-8 h-px w-24 bg-rose-300 dark:bg-rose-700" />
      </div>
    </main>
  );
}
