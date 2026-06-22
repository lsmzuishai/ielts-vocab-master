import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { POMODORO_KEY } from './persist-config'

export type PomodoroPhase = 'focus' | 'shortBreak' | 'longBreak'

interface PomodoroState {
  phase: PomodoroPhase
  timeLeft: number
  isRunning: boolean
  sessionsCompleted: number
  settings: {
    focusMinutes: number
    shortBreakMinutes: number
    longBreakMinutes: number
    sessionsBeforeLongBreak: number
  }
}

interface PomodoroActions {
  start: () => void
  pause: () => void
  reset: () => void
  tick: () => void
  setTimeLeft: (seconds: number) => void
  nextPhase: () => void
  updateSettings: (settings: Partial<PomodoroState['settings']>) => void
  getDurationSeconds: () => number
}

const defaultSettings = {
  focusMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  sessionsBeforeLongBreak: 4,
}

const phaseDurations = (settings: PomodoroState['settings']) => ({
  focus: settings.focusMinutes * 60,
  shortBreak: settings.shortBreakMinutes * 60,
  longBreak: settings.longBreakMinutes * 60,
})

export const usePomodoroStore = create<PomodoroState & PomodoroActions>()(
  persist(
    (set, get) => ({
      phase: 'focus',
      timeLeft: defaultSettings.focusMinutes * 60,
      isRunning: false,
      sessionsCompleted: 0,
      settings: defaultSettings,

      start: () => set({ isRunning: true }),
      pause: () => set({ isRunning: false }),

      reset: () => {
        const state = get()
        set({
          isRunning: false,
          timeLeft: phaseDurations(state.settings)[state.phase],
        })
      },

      tick: () => {
        const state = get()
        if (!state.isRunning || state.timeLeft <= 0) return
        set({ timeLeft: state.timeLeft - 1 })
      },

      setTimeLeft: (seconds) => set({ timeLeft: seconds }),

      nextPhase: () => {
        const state = get()
        let nextPhase: PomodoroPhase
        let sessionsCompleted = state.sessionsCompleted

        if (state.phase === 'focus') {
          sessionsCompleted += 1
          if (sessionsCompleted % state.settings.sessionsBeforeLongBreak === 0) {
            nextPhase = 'longBreak'
          } else {
            nextPhase = 'shortBreak'
          }
        } else {
          nextPhase = 'focus'
        }

        set({
          phase: nextPhase,
          timeLeft: phaseDurations(state.settings)[nextPhase],
          isRunning: false,
          sessionsCompleted,
        })
      },

      updateSettings: (settings) => {
        const state = get()
        const updated = { ...state.settings, ...settings }
        set({
          settings: updated,
          timeLeft: phaseDurations(updated)[state.phase],
        })
      },

      getDurationSeconds: () => {
        const state = get()
        return phaseDurations(state.settings)[state.phase]
      },
    }),
    {
      name: POMODORO_KEY,
      partialize: (state) => ({
        sessionsCompleted: state.sessionsCompleted,
        settings: state.settings,
      }),
    },
  ),
)
