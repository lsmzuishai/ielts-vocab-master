interface BadgeProps {
  children: string
  variant?: 'default' | 'accent' | 'success' | 'danger' | 'muted'
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-cream-dark text-ink-light',
    accent: 'bg-accent-soft text-accent',
    success: 'bg-success-soft text-success',
    danger: 'bg-danger-soft text-danger',
    muted: 'bg-transparent text-ink-muted border border-border',
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono uppercase tracking-wider ${variants[variant]}`}>
      {children}
    </span>
  )
}
