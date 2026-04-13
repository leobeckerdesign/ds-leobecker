const animations = [
  { name: 'animate-fade-in', label: 'Fade In' },
  { name: 'animate-fade-in-up', label: 'Fade In Up' },
  { name: 'animate-scale-in', label: 'Scale In' },
  { name: 'animate-spin', label: 'Spin' },
]

export function Animations() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Animations</h1>
        <p className="text-muted-foreground">Keyframe animations defined in the theme.</p>
      </div>
      <section className="grid grid-cols-2 gap-6">
        {animations.map(({ name, label }) => (
          <div key={name} className="border border-border rounded-lg p-6 flex flex-col items-center gap-4">
            <p className="text-xs font-mono text-muted-foreground">{name}</p>
            <div
              key={Math.random()}
              className={`size-12 bg-primary rounded-md ${name}`}
            />
            <p className="text-sm text-foreground">{label}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
