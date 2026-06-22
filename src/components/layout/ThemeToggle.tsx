import { Moon, Sun, Monitor } from 'lucide-react'
import type { ThemeMode } from '../../hooks/use-theme'

interface ThemeToggleProps {
  mode: ThemeMode
  onChange: (mode: ThemeMode) => void
}

export function ThemeToggle({ mode, onChange }: ThemeToggleProps) {
  const options: { value: ThemeMode; icon: typeof Sun; label: string }[] = [
    { value: 'light', icon: Sun, label: '浅色' },
    { value: 'auto', icon: Monitor, label: '自动' },
    { value: 'dark', icon: Moon, label: '深色' },
  ]

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-full border border-border dark:border-border-dark bg-cream-dark/50 dark:bg-dark-surface/50">
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors ${
            mode === value
              ? 'bg-ink text-cream dark:bg-cream dark:text-ink'
              : 'text-ink-muted hover:text-ink'
          }`}
          title={label}
        >
          <Icon size={14} />
          <span className="hidden sm:inline">{label}</span>
        </button>
      ))}
    </div>
  )
}
