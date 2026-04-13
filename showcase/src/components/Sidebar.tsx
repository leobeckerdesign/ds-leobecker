import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Overview' },
  { to: '/colors', label: 'Colors' },
  { to: '/typography', label: 'Typography' },
  { to: '/spacing', label: 'Spacing' },
  { to: '/shadows', label: 'Shadows' },
  { to: '/components', label: 'Components' },
  { to: '/animations', label: 'Animations' },
]

export function Sidebar() {
  return (
    <aside className="w-56 border-r border-border bg-card p-6 flex flex-col gap-1 min-h-screen">
      <h1 className="font-display text-lg font-bold text-foreground mb-6">Design System</h1>
      <nav className="flex flex-col gap-1">
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
