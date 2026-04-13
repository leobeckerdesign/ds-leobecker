import { cn } from '../lib/utils.js'

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  active?: boolean
}

export function Pill({ active, className, children, ...props }: PillProps) {
  return (
    <span
      className={cn(
        'inline-grid place-content-center h-5 px-2 border font-mono text-xs uppercase tracking-wide transition-colors',
        active
          ? 'bg-muted text-foreground border-border'
          : 'bg-card text-muted-foreground border-border',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
