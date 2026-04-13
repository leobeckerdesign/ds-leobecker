import { ColorSwatch } from '../components/ColorSwatch'

const surfaces = [
  { name: 'teal-1000', value: '#00110e', label: 'Page bg' },
  { name: 'teal-900', value: '#00201c', label: 'Card bg' },
  { name: 'teal-800', value: '#00302a', label: 'Elevated' },
  { name: 'teal-700', value: '#00453f', label: 'Borders' },
  { name: 'teal-600', value: '#005c54', label: 'Strong border' },
  { name: 'teal-500', value: '#326f68', label: 'Subtle fg' },
  { name: 'teal-400', value: '#6e8a83', label: 'Muted fg' },
]

const foregrounds = [
  { name: 'beige-50', value: '#e8dcc1', label: 'Strong text' },
  { name: 'beige-100', value: '#d4c7a8', label: 'Secondary' },
  { name: 'beige-200', value: '#c4b597', label: 'Default body' },
  { name: 'beige-300', value: '#9dafa4', label: 'Transition' },
]

const accents = [
  { name: 'orange-100', value: '#f05524', label: 'Primary CTA' },
  { name: 'orange-200', value: '#e34a18', label: 'Hover' },
  { name: 'orange-300', value: '#d2441c', label: 'Pressed' },
]

const status = [
  { name: 'success', value: '#79e27e' },
  { name: 'error', value: '#ff4b4b' },
  { name: 'warning', value: '#f5c542' },
  { name: 'info', value: '#4b9eff' },
]

export function Colors() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Colors</h1>
        <p className="text-muted-foreground">Teal surfaces, orange accent, beige foreground.</p>
      </div>
      <section>
        <h2 className="text-xl font-semibold mb-4">Surfaces (Teal)</h2>
        <div className="grid grid-cols-4 gap-4">
          {surfaces.map(({ name, value, label }) => (
            <ColorSwatch key={name} name={name} value={value} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Foreground (Beige)</h2>
        <div className="grid grid-cols-4 gap-4">
          {foregrounds.map(({ name, value }) => (
            <ColorSwatch key={name} name={name} value={value} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Accent (Orange)</h2>
        <div className="grid grid-cols-4 gap-4">
          {accents.map(({ name, value }) => (
            <ColorSwatch key={name} name={name} value={value} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold mb-4">Status</h2>
        <div className="grid grid-cols-4 gap-4">
          {status.map(({ name, value }) => (
            <ColorSwatch key={name} name={name} value={value} />
          ))}
        </div>
      </section>
    </div>
  )
}
