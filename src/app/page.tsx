import { Pill } from '@/components/ui/pill';

const tools = ['ESLint', 'Prettier', 'Tailwind CSS', 'Husky', 'lint-staged', 'Vitest'] as const;

const HomePage = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
    <section className="mx-auto max-w-2xl text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Welcome to</p>
      <h1 className="mt-2 text-4xl font-bold leading-tight text-slate-100 sm:text-5xl">
        Next.js 14 + TypeScript + Tailwind Starter
      </h1>
      <p className="mt-4 text-base text-slate-300 sm:text-lg">
        This project comes pre-configured with ESLint, Prettier, Husky, lint-staged, Vitest, and absolute
        import aliases to speed up your next idea.
      </p>
    </section>
    <div className="flex flex-wrap items-center justify-center gap-3">
      {tools.map((tool) => (
        <Pill key={tool} label={tool} />
      ))}
    </div>
  </main>
);

export default HomePage;
