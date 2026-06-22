import type { ReactNode } from 'react'
import { Nav } from './Nav'

interface ShellProps {
  children: ReactNode
}

export function Shell({ children }: ShellProps) {
  return (
    <div className="min-h-svh flex flex-col">
      <header className="sticky top-0 z-50 bg-cream/80 dark:bg-dark-bg/80 backdrop-blur-md border-b border-border dark:border-border-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-ink text-cream flex items-center justify-center font-serif text-xl font-bold">V</span>
            <span className="font-serif text-lg font-semibold tracking-tight">IELTS Vocab Master</span>
          </a>
          <div className="hidden sm:flex items-center gap-6">
            <Nav />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>

      <footer className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-cream/95 dark:bg-dark-bg/95 backdrop-blur-md border-t border-border dark:border-border-dark safe-area-pb">
        <Nav mobile />
      </footer>

      <footer className="hidden sm:block py-8 text-center text-sm text-ink-muted">
        <p>IELTS Vocab Master · 艾宾浩斯 · 康奈尔笔记 · 番茄工作法</p>
      </footer>
    </div>
  )
}
