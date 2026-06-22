import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, className = '', padding = 'md' }: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div
      className={`bg-white/60 dark:bg-dark-surface/60 border border-border dark:border-border-dark rounded-2xl backdrop-blur-sm transition-colors ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  )
}
