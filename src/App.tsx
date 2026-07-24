import { Button } from "@/components/ui/button";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background text-foreground">
      <h1 className="text-3xl font-semibold">Life Roadmap</h1>
      <p className="text-muted-foreground">
        Current state → Desired objective → Bridge skills → Recommended
        actions
      </p>
      <Button>Get started</Button>
    </main>
  );
}

export default App;
