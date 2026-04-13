import { cn } from '../lib/utils.js'
import { type VariantProps, cva } from 'class-variance-authority'

const badgeVariants = cva(
  'inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wide',
  {
    variants: {
      variant: {
        default: 'text-muted-foreground',
        success: '[&_.badge-dot]:bg-green-500',
        error: '[&_.badge-dot]:bg-red-500',
        warning: '[&_.badge-dot]:bg-yellow-500',
        info: '[&_.badge-dot]:bg-blue-500',
        muted: 'text-muted-foreground [&_.badge-dot]:bg-muted-foreground [&_.badge-dot]:!animate-none',
      },
    },
    defaultVariants: { variant: 'default' },
  }
)

export interface BadgeDotProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  label: string
}

export function BadgeDot({ label, variant, className, ...props }: BadgeDotProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      <span className="badge-dot size-2 shrink-0 bg-primary animate-blink" />
      <span className="text-foreground">{label}</span>
    </div>
  )
}
