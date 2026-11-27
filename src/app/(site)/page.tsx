import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-start justify-center gap-4 px-6 py-24 md:px-16">
      <p className="font-mono text-sm text-laterite">P—021</p>
      <h1 className="text-5xl font-medium tracking-tight">Landon &amp; Co.</h1>
      <p className="max-w-md border-t border-ink-15 pt-4 text-stone">
        Site build in progress.
      </p>
      <Button>Start a project</Button>
    </main>
  );
}
