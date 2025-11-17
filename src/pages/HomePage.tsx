import { Button } from '../components/ui/button';

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <h1 className="text-3xl font-bold">Hello World 👋</h1>
      <p className="text-muted-foreground">
        React + Vite + Tailwind + shadcn-style UI + React Router + React Query + Vitest
      </p>
      <Button>Primary button</Button>
    </div>
  );
}
