const typeScale = [
  { name: 'Display Large', class: 'text-[56px] font-bold leading-[1.05] tracking-[-0.022em]' },
  { name: 'Display', class: 'text-[40px] font-bold leading-[1.1] tracking-[-0.022em]' },
  { name: 'Heading Large', class: 'text-[32px] font-semibold leading-[1.2] tracking-[-0.016em]' },
  { name: 'Heading', class: 'text-[24px] font-semibold leading-[1.25] tracking-[-0.012em]' },
  { name: 'Heading Small', class: 'text-[20px] font-semibold leading-[1.3] tracking-[-0.006em]' },
  { name: 'Body Large', class: 'text-[18px] font-normal leading-[1.6]' },
  { name: 'Body', class: 'text-[16px] font-normal leading-[1.5]' },
  { name: 'Body Small', class: 'text-[14px] font-normal leading-[1.5]' },
  { name: 'Caption', class: 'text-[12px] font-normal leading-[1.5] tracking-[0.01em]' },
  { name: 'Overline', class: 'text-[11px] font-semibold leading-[1.3] tracking-[0.05em] uppercase' },
]

export function Typography() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl font-bold mb-2">Typography</h1>
        <p className="text-muted-foreground">Type scale and font specimens.</p>
      </div>
      <section className="space-y-6">
        {typeScale.map(({ name, class: cls }) => (
          <div key={name} className="border-b border-border pb-4">
            <p className="text-xs font-mono text-muted-foreground mb-1">{name}</p>
            <p className={cls}>The quick brown fox jumps over the lazy dog</p>
          </div>
        ))}
      </section>
    </div>
  )
}
