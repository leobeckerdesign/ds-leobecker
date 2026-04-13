import { cn } from '../lib/utils.js'
import { type VariantProps, cva } from 'class-variance-authority'
import { forwardRef } from 'react'

const stripeButtonVariants = cva(
  'relative inline-flex items-center justify-center gap-2 font-mono text-sm uppercase tracking-wide border transition-colors overflow-hidden disabled:opacity-50 disabled:pointer-events-none',
  {
    variants: {
      variant: {
        primary: 'bg-card text-foreground border-border hover:border-primary hover:text-primary',
        accent: 'bg-primary text-primary-foreground border-primary hover:bg-card hover:text-primary',
        secondary: 'bg-card text-foreground border-border hover:border-primary',
        ghost: 'bg-transparent text-muted-foreground border-transparent hover:text-foreground hover:bg-muted',
      },
      size: {
        sm: 'h-[22px] px-3 text-xs',
        default: 'h-[28px] px-5 text-sm',
        lg: 'h-[34px] px-7 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  }
)

export interface StripeButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof stripeButtonVariants> {}

export const StripeButton = forwardRef<HTMLButtonElement, StripeButtonProps>(
  ({ variant, size, className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(stripeButtonVariants({ variant, size }), 'group', className)}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-[0.08] transition-opacity duration-150 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, currentColor 4px, currentColor 5px)',
          }}
          aria-hidden="true"
        />
      </button>
    )
  }
)
StripeButton.displayName = 'StripeButton'
