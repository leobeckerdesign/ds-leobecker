import { ColorSwatch } from '../components/ColorSwatch'

const semanticColors = [
  { name: '--background', var: 'var(--background)' },
  { name: '--foreground', var: 'var(--foreground)' },
  { name: '--primary', var: 'var(--primary)' },
  { name: '--primary-foreground', var: 'var(--primary-foreground)' },
  { name: '--secondary', var: 'var(--secondary)' },
  { name: '--muted', var: 'var(--muted)' },
  { name: '--muted-foreground', var: 'var(--muted-foreground)' },
  { name: '--accent', var: 'var(--accent)' },
  { name: '--destructive', var: 'var(--destructive)' },
  { name: '--border', var: 'var(--border)' },
  { name: '--input', var: 'var(--input)' },
  { name: '--ring', var: 'var(--ring)' },
]

export function Colors() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Colors</h1>
        <p className="text-muted-foreground">Semantic color tokens mapped to CSS variables.</p>
      </div>
      <section>
        <h2 className="text-xl font-semibold mb-4">Semantic Colors</h2>
        <div className="grid grid-cols-4 gap-4">
          {semanticColors.map(({ name, var: v }) => (
            <ColorSwatch key={name} name={name} value={v} />
          ))}
        </div>
      </section>
    </div>
  )
}
