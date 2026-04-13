export function Components() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Components</h1>
        <p className="text-muted-foreground">
          shadcn/ui components themed by this design system, plus custom components.
        </p>
      </div>
      <section>
        <h2 className="text-xl font-semibold mb-4">Buttons</h2>
        <div className="flex gap-3 flex-wrap">
          <button className="bg-primary text-primary-foreground px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">Primary</button>
          <button className="bg-secondary text-secondary-foreground px-5 py-2 rounded-md text-sm font-medium border border-border hover:bg-muted transition-colors">Secondary</button>
          <button className="text-muted-foreground px-5 py-2 rounded-md text-sm font-medium hover:text-foreground hover:bg-muted transition-colors">Ghost</button>
          <button className="bg-destructive text-primary-foreground px-5 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">Destructive</button>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Inputs</h2>
        <div className="flex flex-col gap-3 max-w-sm">
          <input type="text" placeholder="Default input" className="bg-card border border-input rounded-md px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          <input type="text" placeholder="Disabled" disabled className="bg-muted border border-input rounded-md px-3 py-2 text-sm text-muted-foreground cursor-not-allowed" />
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Cards</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Card Title</h3>
            <p className="text-sm text-muted-foreground">Card description with muted text.</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold mb-2">Another Card</h3>
            <p className="text-sm text-muted-foreground">Cards use the card background token.</p>
          </div>
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Badges</h2>
        <div className="flex gap-2">
          <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded-md text-xs font-medium">Primary</span>
          <span className="bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md text-xs font-medium border border-border">Secondary</span>
          <span className="bg-destructive text-primary-foreground px-2 py-0.5 rounded-md text-xs font-medium">Destructive</span>
        </div>
      </section>
    </div>
  )
}
