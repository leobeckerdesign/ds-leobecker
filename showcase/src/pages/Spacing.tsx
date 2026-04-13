const spacingScale = [
  { token: '1', value: '4px' },
  { token: '2', value: '8px' },
  { token: '3', value: '12px' },
  { token: '4', value: '16px' },
  { token: '5', value: '20px' },
  { token: '6', value: '24px' },
  { token: '8', value: '32px' },
  { token: '10', value: '40px' },
  { token: '12', value: '48px' },
  { token: '16', value: '64px' },
  { token: '20', value: '80px' },
  { token: '24', value: '96px' },
]

export function Spacing() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Spacing</h1>
        <p className="text-muted-foreground">4px base unit spacing scale.</p>
      </div>
      <section className="space-y-3">
        {spacingScale.map(({ token, value }) => (
          <div key={token} className="flex items-center gap-4">
            <span className="w-20 text-xs font-mono text-muted-foreground">space-{token}</span>
            <div className="bg-primary h-4" style={{ width: value }} />
            <span className="text-xs font-mono text-muted-foreground">{value}</span>
          </div>
        ))}
      </section>
    </div>
  )
}
