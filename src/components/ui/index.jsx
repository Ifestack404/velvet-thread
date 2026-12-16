/**
 * shadcn/ui-style component library for VELVET THREAD.
 * Same design tokens, variants (cva) and composition patterns as shadcn/ui:
 * Button, Badge, Card, Input, Textarea, Label, Separator, Skeleton, Avatar,
 * Progress, Alert, Tabs, Accordion, Checkbox, RadioGroup, Switch, Slider,
 * Select, Breadcrumb, Pagination, Table, Tooltip, DropdownMenu, Dialog, Sheet.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '../../lib/utils.js'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground shadow hover:bg-primary/90',
        destructive: 'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
        outline: 'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 rounded-full px-4 text-xs',
        lg: 'h-12 rounded-full px-8 text-base',
        icon: 'h-10 w-10 rounded-full',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export function Button({ className, variant, size, ...props }) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground shadow',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground shadow',
        outline: 'text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)
export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export function Card({ className, ...props }) {
  return <div className={cn('rounded-3xl border bg-card text-card-foreground shadow-sm', className)} {...props} />
}
export function CardHeader({ className, ...props }) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
}
export function CardTitle({ className, ...props }) {
  return <h3 className={cn('font-semibold leading-none tracking-tight', className)} {...props} />
}
export function CardDescription({ className, ...props }) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />
}
export function CardContent({ className, ...props }) {
  return <div className={cn('p-6 pt-0', className)} {...props} />
}
export function CardFooter({ className, ...props }) {
  return <div className={cn('flex items-center p-6 pt-0', className)} {...props} />
}

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'flex h-11 w-full rounded-full border border-input bg-background px-4 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      {...props}
    />
  )
}
export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={cn(
        'flex min-h-[90px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
      {...props}
    />
  )
}
export function Label({ className, ...props }) {
  return <label className={cn('text-sm font-semibold leading-none', className)} {...props} />
}
export function Separator({ className }) {
  return <div role="separator" className={cn('h-px w-full shrink-0 bg-border', className)} />
}
export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-2xl bg-muted', className)} />
}
export function Avatar({ src, fallback, className }) {
  const [err, setErr] = useState(false)
  return (
    <span className={cn('relative flex h-11 w-11 shrink-0 overflow-hidden rounded-full bg-secondary', className)}>
      {src && !err ? (
        <img src={src} alt="" className="aspect-square h-full w-full object-cover" onError={() => setErr(true)} />
      ) : (
        <span className="flex h-full w-full items-center justify-center text-sm font-bold">{fallback}</span>
      )}
    </span>
  )
}
export function Progress({ value = 0, className }) {
  return (
    <div className={cn('relative h-2.5 w-full overflow-hidden rounded-full bg-secondary', className)}>
      <div className="h-full bg-primary transition-all duration-500" style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  )
}
export function Alert({ title, children, className }) {
  return (
    <div role="alert" className={cn('relative w-full rounded-2xl border bg-background px-4 py-3 text-sm shadow-sm', className)}>
      {title && <h5 className="mb-1 font-semibold leading-none tracking-tight">{title}</h5>}
      <div className="text-muted-foreground">{children}</div>
    </div>
  )
}

export function Tabs({ tabs, value, onChange, className }) {
  return (
    <div className={cn('inline-flex h-11 items-center justify-center rounded-full bg-muted p-1 text-muted-foreground', className)} role="tablist">
      {tabs.map((t) => (
        <button
          key={t.value}
          role="tab"
          aria-selected={value === t.value}
          onClick={() => onChange(t.value)}
          className={cn(
            'inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold transition-all',
            value === t.value && 'bg-background text-foreground shadow',
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Accordion({ items, className }) {
  const [open, setOpen] = useState(0)
  return (
    <div className={className}>
      {items.map((item, i) => (
        <div key={item.title} className="border-b">
          <button
            className="flex w-full items-center justify-between py-4 text-left font-semibold hover:underline"
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            {item.title}
            <span className={cn('transition-transform', open === i && 'rotate-180')}>⌄</span>
          </button>
          {open === i && <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{item.body}</p>}
        </div>
      ))}
    </div>
  )
}

export function Checkbox({ checked, onChange, label, id }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
      <button
        id={id}
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'flex h-5 w-5 items-center justify-center rounded-md border border-primary text-primary-foreground shadow transition-colors',
          checked ? 'bg-primary' : 'bg-background text-transparent',
        )}
      >
        ✓
      </button>
      {label}
    </label>
  )
}

export function RadioGroup({ options, value, onChange, name }) {
  return (
    <div className="flex flex-wrap gap-4" role="radiogroup" aria-label={name}>
      {options.map((o) => (
        <label key={o} className="flex cursor-pointer items-center gap-2 text-sm font-medium">
          <button
            type="button"
            role="radio"
            aria-checked={value === o}
            onClick={() => onChange(o)}
            className="flex h-5 w-5 items-center justify-center rounded-full border border-primary bg-background shadow"
          >
            {value === o && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
          </button>
          {o}
        </label>
      ))}
    </div>
  )
}

export function Switch({ checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 text-sm font-medium">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', checked ? 'bg-primary' : 'bg-input')}
      >
        <span className={cn('absolute top-0.5 h-5 w-5 rounded-full bg-background shadow transition-all', checked ? 'left-[22px]' : 'left-0.5')} />
      </button>
      {label}
    </label>
  )
}

export function Slider({ value, min, max, step = 1000, onChange, format }) {
  return (
    <div className="w-full">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[hsl(var(--primary))]"
        aria-label="Price range"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{format ? format(min) : min}</span>
        <span className="font-semibold text-foreground">Up to {format ? format(value) : value}</span>
      </div>
    </div>
  )
}

export function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        'flex h-11 items-center justify-between whitespace-nowrap rounded-full border border-input bg-background px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-ring',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  )
}

export function Breadcrumb({ items }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        {items.map((item, i) => (
          <li key={item} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>›</span>}
            <span className={i === items.length - 1 ? 'font-semibold text-foreground' : ''}>{item}</span>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  return (
    <nav className="flex items-center justify-center gap-1" aria-label="pagination">
      <Button variant="ghost" size="sm" disabled={page === 1} onClick={() => onChange(page - 1)}>‹ Prev</Button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <Button key={p} variant={p === page ? 'outline' : 'ghost'} size="icon" className="h-9 w-9" onClick={() => onChange(p)}>
          {p}
        </Button>
      ))}
      <Button variant="ghost" size="sm" disabled={page === pages} onClick={() => onChange(page + 1)}>Next ›</Button>
    </nav>
  )
}

export function Table({ columns, rows }) {
  return (
    <div className="w-full overflow-auto rounded-2xl border">
      <table className="w-full caption-bottom text-sm">
        <thead className="[&_tr]:border-b">
          <tr className="border-b bg-muted/50">
            {columns.map((c) => (
              <th key={c} className="h-11 px-4 text-left align-middle font-semibold text-muted-foreground">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b transition-colors hover:bg-muted/50">
              {row.map((cell, j) => (
                <td key={j} className="p-4 align-middle">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Tooltip({ label, children }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute -top-9 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground opacity-0 shadow transition-opacity group-hover:opacity-100">
        {label}
      </span>
    </span>
  )
}

export function DropdownMenu({ label, items, onSelect }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="relative inline-block">
      <Button variant="outline" onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open}>
        {label} ⌄
      </Button>
      {open && (
        <span className="absolute right-0 z-50 mt-2 block min-w-[180px] overflow-hidden rounded-2xl border bg-popover p-1 text-popover-foreground shadow-md" role="menu">
          {items.map((item) => (
            <button
              key={item.value}
              role="menuitem"
              className="flex w-full items-center rounded-xl px-3 py-2 text-left text-sm hover:bg-accent"
              onClick={() => { onSelect(item.value); setOpen(false) }}
            >
              {item.label}
            </button>
          ))}
        </span>
      )}
    </span>
  )
}

/** shadcn/ui Carousel pattern (embla-style API, dependency-free engine). */
export function Carousel({ children, className, autoPlay = 0, showArrows = true, showDots = true }) {
  const trackId = useId().replace(/:/g, '')
  const trackRef = trackId
  const [index, setIndex] = useState(0)
  const count = Array.isArray(children) ? children.length : 1
  const go = (i) => {
    const next = ((i % count) + count) % count
    setIndex(next)
    const el = document.getElementById(trackRef)
    if (el) el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }
  useEffect(() => {
    if (!autoPlay) return
    const t = setInterval(() => setIndex((v) => {
      const next = (v + 1) % count
      const el = document.getElementById(trackRef)
      if (el) el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
      return next
    }), autoPlay)
    return () => clearInterval(t)
  })
  return (
    <div className={cn('relative', className)} role="region" aria-roledescription="carousel">
      <div id={trackRef} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {(Array.isArray(children) ? children : [children]).map((child, i) => (
          <div key={i} className="min-w-0 shrink-0 grow-0 basis-full snap-center" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${count}`}>
            {child}
          </div>
        ))}
      </div>
      {showArrows && count > 1 && (
        <>
          <button aria-label="Previous slide" onClick={() => go(index - 1)}
            className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-xl shadow backdrop-blur transition hover:bg-background">‹</button>
          <button aria-label="Next slide" onClick={() => go(index + 1)}
            className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-background/90 text-xl shadow backdrop-blur transition hover:bg-background">›</button>
        </>
      )}
      {showDots && count > 1 && (
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {Array.from({ length: count }).map((_, i) => (
            <button key={i} aria-label={`Go to slide ${i + 1}`} onClick={() => go(i)}
              className={cn('h-2.5 rounded-full transition-all', i === index ? 'w-8 bg-white' : 'w-2.5 bg-white/50')} />
          ))}
        </div>
      )}
    </div>
  )
}
