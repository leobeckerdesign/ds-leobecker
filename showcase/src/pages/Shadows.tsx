const shadows = [
  { name: 'shadow-sm', class: 'shadow-sm' },
  { name: 'shadow-md', class: 'shadow-md' },
  { name: 'shadow-lg', class: 'shadow-lg' },
  { name: 'shadow-xl', class: 'shadow-xl' },
]

export function Shadows() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Shadows</h1>
        <p className="text-muted-foreground">Elevation system.</p>
      </div>
      <section className="grid grid-cols-2 gap-8">
        {shadows.map(({ name, class: cls }) => (
          <div key={name} className={`bg-card border border-border rounded-lg p-8 ${cls}`}>
            <p className="text-sm font-mono text-muted-foreground">{name}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
