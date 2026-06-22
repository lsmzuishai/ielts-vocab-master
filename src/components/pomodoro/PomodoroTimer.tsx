import { useEffect, useRef } from 'react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { usePomodoroStore } from '../../store/usePomodoroStore'
import { formatDuration } from '../../utils/date-helpers'
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'

const phaseLabels: Record<import('../../store/usePomodoroStore').PomodoroPhase, string> = {
  focus: '专注学习',
  shortBreak: '短休息',
  longBreak: '长休息',
}

export function PomodoroTimer() {
  const store = usePomodoroStore()
  const { phase, timeLeft, isRunning, sessionsCompleted, start, pause, reset, tick, nextPhase } = store
  const intervalRef = useRef<number | null>(null)
  const lastTickRef = useRef<number>(0)

  useEffect(() => {
    if (isRunning) {
      lastTickRef.current = Date.now()
      intervalRef.current = window.setInterval(() => {
        const now = Date.now()
        const delta = Math.floor((now - lastTickRef.current) / 1000)
        if (delta >= 1) {
          tick()
          lastTickRef.current = now
        }
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning, tick])

  useEffect(() => {
    if (timeLeft <= 0 && isRunning) {
      pause()
      if (Notification.permission === 'granted') {
        new Notification('番茄钟结束', {
          body: phase === 'focus' ? '休息一下，保持高效。' : '该开始下一轮专注了。',
          icon: '/ielts-vocab-master/icon-192x192.png',
        })
      }
    }
  }, [timeLeft, isRunning, phase, pause])

  const progress = 1 - timeLeft / store.getDurationSeconds()

  return (
    <Card className="max-w-md mx-auto text-center space-y-8 py-12">
      <div className="space-y-2">
        <p className="label-caps">{phaseLabels[phase]}</p>
        <p className="text-sm text-ink-muted">已完成 {sessionsCompleted} 个番茄钟</p>
      </div>

      <div className="relative w-64 h-64 mx-auto">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="4" className="text-cream-dark dark:text-dark-surface" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${progress * 283} 283`}
            className="text-accent transition-all"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-5xl font-medium">{formatDuration(timeLeft)}</span>
        </div>
      </div>

      <div className="flex justify-center gap-3">
        {isRunning ? (
          <Button variant="secondary" onClick={pause}>
            <Pause size={18} /> 暂停
          </Button>
        ) : (
          <Button variant="primary" onClick={start}>
            <Play size={18} /> 开始
          </Button>
        )}
        <Button variant="secondary" onClick={reset}>
          <RotateCcw size={18} /> 重置
        </Button>
        <Button variant="ghost" onClick={nextPhase}>
          <SkipForward size={18} /> 跳过
        </Button>
      </div>
    </Card>
  )
}
