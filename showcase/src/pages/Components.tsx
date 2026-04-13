import { BadgeDot } from '../../../src/components/badge-dot'
import { StripeButton } from '../../../src/components/stripe-button'
import { AccentDot } from '../../../src/components/accent-dot'
import { Pill } from '../../../src/components/pill'
import { BackgroundPattern } from '../../../src/components/background-pattern'

export function Components() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Components</h1>
        <p className="text-muted-foreground">Custom Leo Becker components + shadcn/ui themed.</p>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-4">BadgeDot</h2>
        <div className="flex gap-4 flex-wrap">
          <BadgeDot label="Default" />
          <BadgeDot label="Success" variant="success" />
          <BadgeDot label="Error" variant="error" />
          <BadgeDot label="Warning" variant="warning" />
          <BadgeDot label="Info" variant="info" />
          <BadgeDot label="Muted" variant="muted" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">StripeButton</h2>
        <div className="flex gap-3 flex-wrap items-center">
          <StripeButton variant="primary">Primary</StripeButton>
          <StripeButton variant="accent">Accent</StripeButton>
          <StripeButton variant="secondary">Secondary</StripeButton>
          <StripeButton variant="ghost">Ghost</StripeButton>
        </div>
        <div className="flex gap-3 flex-wrap items-center mt-4">
          <StripeButton size="sm">Small</StripeButton>
          <StripeButton size="default">Default</StripeButton>
          <StripeButton size="lg">Large</StripeButton>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">AccentDot</h2>
        <div className="flex items-center gap-2">
          <AccentDot /> <span className="text-sm text-muted-foreground">Animated indicator</span>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Pill</h2>
        <div className="flex gap-2">
          <Pill>Default</Pill>
          <Pill active>Active</Pill>
          <Pill>Another</Pill>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">BackgroundPattern</h2>
        <div className="grid grid-cols-3 gap-4">
          {(['diagonal', 'grid', 'lines'] as const).map((p) => (
            <div key={p} className="relative h-32 border border-border overflow-hidden">
              <BackgroundPattern pattern={p} />
              <div className="relative z-10 p-4">
                <p className="text-xs font-mono text-muted-foreground">{p}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">shadcn/ui Themed</h2>
        <p className="text-sm text-muted-foreground mb-4">Standard components inherit the Leo Becker theme automatically.</p>
        <div className="space-y-6">
          <div className="flex gap-3">
            <button className="bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity">Primary</button>
            <button className="bg-secondary text-secondary-foreground px-5 py-2 text-sm font-medium border border-border hover:bg-muted transition-colors">Secondary</button>
            <button className="text-muted-foreground px-5 py-2 text-sm hover:text-foreground hover:bg-muted transition-colors">Ghost</button>
          </div>
          <div className="flex flex-col gap-3 max-w-sm">
            <input type="text" placeholder="Default input" className="bg-card border border-input px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="bg-card border border-border p-6 max-w-sm">
            <h3 className="font-semibold mb-2">Card</h3>
            <p className="text-sm text-muted-foreground">Cards use zero radius, teal surface.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
