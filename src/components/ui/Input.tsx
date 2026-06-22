import type { InputHTMLAttributes } from 'react'

export function Input({ className = '', ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`w-full px-4 py-3 rounded-xl border border-border dark:border-border-dark bg-transparent focus:outline-none focus:border-accent transition-colors ${className}`}
      {...props}
    />
  )
}
