interface ColorSwatchProps {
  name: string
  value: string
  className?: string
}

export function ColorSwatch({ name, value, className }: ColorSwatchProps) {
  return (
    <button
      className="flex flex-col gap-2 text-left group"
      onClick={() => navigator.clipboard.writeText(name)}
      title={`Click to copy: ${name}`}
    >
      <div
        className={`w-full h-16 rounded-lg border border-border ${className ?? ''}`}
        style={{ backgroundColor: value }}
      />
      <div>
        <p className="text-xs font-mono text-foreground group-hover:text-primary transition-colors">{name}</p>
        <p className="text-xs font-mono text-muted-foreground">{value}</p>
      </div>
    </button>
  )
}
