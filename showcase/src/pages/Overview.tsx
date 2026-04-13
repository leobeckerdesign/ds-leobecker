export function Overview() {
  return (
    <div className="max-w-3xl space-y-8">
      <h1 className="font-display text-4xl font-bold">DS Leo Becker</h1>
      <p className="text-lg text-muted-foreground">
        Design system for LBK Content House. Brutalist, dark-mode first. Built on Tailwind 4 + shadcn/ui.
      </p>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Design Principles</h2>
        <ul className="space-y-3 text-muted-foreground">
          <li><strong className="text-foreground">Zero radius by default</strong> — All structural components have radius 0. Exceptions only for affordance clarity: pill shapes on toggles/avatars, soft radius on progress bars.</li>
          <li><strong className="text-foreground">Mono chrome</strong> — UI labels, meta, badges use Geist Mono uppercase.</li>
          <li><strong className="text-foreground">1px borders, two styles</strong> — Solid for component outlines, dashed for content rhythm.</li>
          <li><strong className="text-foreground">Stripe hover</strong> — Buttons animate a 45-degree diagonal stripe layer on hover.</li>
          <li><strong className="text-foreground">Accent dot</strong> — Animated 8px dot blinks as section/status indicator.</li>
          <li><strong className="text-foreground">Texture as background only</strong> — Never place text directly on patterns.</li>
        </ul>
      </section>
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Color Philosophy</h2>
        <p className="text-muted-foreground">
          Teal surface hierarchy (dark to light), orange accent for CTAs, beige foreground for readability. Status colors for feedback states.
        </p>
      </section>
    </div>
  )
}
