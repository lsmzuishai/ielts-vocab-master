import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  BookOpen,
  Wrench,
  Timer,
  GraduationCap,
  Settings,
} from 'lucide-react'

interface NavProps {
  mobile?: boolean
}

const links = [
  { to: '/', label: '首页', icon: LayoutDashboard },
  { to: '/study', label: '学习', icon: BookOpen },
  { to: '/tools', label: '工具', icon: Wrench },
  { to: '/pomodoro', label: '番茄钟', icon: Timer },
  { to: '/methods', label: '方法', icon: GraduationCap },
  { to: '/settings', label: '设置', icon: Settings },
]

export function Nav({ mobile }: NavProps) {
  const location = useLocation()

  if (mobile) {
    return (
      <nav className="flex justify-around items-center h-16">
        {links.slice(0, 5).map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 text-xs ${
                active ? 'text-accent' : 'text-ink-muted'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </NavLink>
          )
        })}
      </nav>
    )
  }

  return (
    <nav className="flex items-center gap-6">
      {links.map(({ to, label }) => {
        const active = location.pathname === to || (to !== '/' && location.pathname.startsWith(to))
        return (
          <NavLink
            key={to}
            to={to}
            className={`text-sm font-medium transition-colors ${
              active
                ? 'text-accent border-b-2 border-accent'
                : 'text-ink-light hover:text-ink'
            }`}
          >
            {label}
          </NavLink>
        )
      })}
    </nav>
  )
}
