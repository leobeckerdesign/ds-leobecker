import { cn } from '../lib/utils.js'

type PatternType = 'diagonal' | 'grid' | 'lines'

const patterns: Record<PatternType, { image: string; size?: string }> = {
  diagonal: {
    image: 'repeating-linear-gradient(45deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 12px)',
  },
  grid: {
    image: 'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
    size: '24px 24px',
  },
  lines: {
    image: 'linear-gradient(currentColor 1px, transparent 1px)',
    size: '1px 24px',
  },
}

export interface BackgroundPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  pattern?: PatternType
}

export function BackgroundPattern({ pattern = 'diagonal', className, ...props }: BackgroundPatternProps) {
  const p = patterns[pattern]
  return (
    <div
      className={cn('absolute inset-0 pointer-events-none opacity-[0.04]', className)}
      style={{
        backgroundImage: p.image,
        backgroundSize: p.size,
      }}
      aria-hidden="true"
      {...props}
    />
  )
}
