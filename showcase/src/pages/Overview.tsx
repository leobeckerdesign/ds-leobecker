export function Overview() {
  return (
    <div className="max-w-3xl space-y-8">
      <h1 className="font-display text-4xl font-bold">DS Leo Becker</h1>
      <p className="text-lg text-muted-foreground">
        Design system built with Tailwind CSS 4 + shadcn/ui.
        Edit <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">src/tokens/tokens.json</code> and
        run <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">npm run generate</code> to update.
      </p>
    </div>
  )
}
