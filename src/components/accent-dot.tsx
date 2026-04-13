import { cn } from '../lib/utils.js'

export function AccentDot({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('inline-block size-2 bg-primary animate-blink', className)}
      aria-hidden="true"
      {...props}
    />
  )
}
