import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  Word,
  CustomWord,
  LearningRecord,
  ReviewItem,
  UserGoal,
  CornellNote,
  MistakeLog,
  DailySession,
  StudySettings,
  WordCategory,
} from '../models/types'
import { getSeedWords } from '../data/seed-words'
import { scheduleReview, getToday } from '../algorithms/ebbinghaus'
import { STORAGE_KEY, STORAGE_VERSION, runMigrations } from './persist-config'

export interface VocabStoreState {
  words: Word[]
  customWords: CustomWord[]
  learningRecords: Record<string, LearningRecord>
  reviewItems: ReviewItem[]
  goals: UserGoal[]
  cornellNotes: Record<string, CornellNote>
  favorites: string[]
  mistakeLogs: MistakeLog[]
  dailySessions: DailySession[]
  settings: StudySettings
  storageVersion: number
  initialized: boolean
}

export interface VocabStoreActions {
  initialize: () => void
  setInitialized: (value: boolean) => void
  markWordStudied: (wordId: string, isCorrect: boolean) => void
  addToFavorites: (wordId: string) => void
  removeFromFavorites: (wordId: string) => void
  toggleFavorite: (wordId: string) => void
  addMistake: (mistake: Omit<MistakeLog, 'id' | 'occurredAt'>) => void
  removeMistake: (id: string) => void
  addCustomWord: (word: Omit<Word, 'id'>) => void
  removeCustomWord: (id: string) => void
  saveCornellNote: (wordId: string, note: Partial<CornellNote>) => void
  updateGoal: (goal: UserGoal) => void
  updateSettings: (settings: Partial<StudySettings>) => void
  completeSession: (minutes: number, newWords: number, reviews: number) => void
  importWords: (words: Word[]) => void
  importData: (data: Partial<VocabStoreState>) => void
  exportData: () => object
  resetProgress: () => void
  getAllWords: () => Word[]
  getWordById: (id: string) => Word | undefined
  isFavorite: (wordId: string) => boolean
}

const defaultGoals: UserGoal[] = [
  { category: 'ielts', dailyNewWords: 15, dailyReviewLimit: 45, active: true },
  { category: 'cet4', dailyNewWords: 10, dailyReviewLimit: 30, active: false },
  { category: 'high-school', dailyNewWords: 10, dailyReviewLimit: 30, active: false },
  { category: 'junior', dailyNewWords: 10, dailyReviewLimit: 30, active: false },
]

const defaultSettings: StudySettings = {
  reminderEnabled: false,
  reminderTime: '20:00',
  autoPlayAudio: false,
  theme: 'auto',
}

const initialState: Omit<VocabStoreState, 'initialized'> = {
  words: [],
  customWords: [],
  learningRecords: {},
  reviewItems: [],
  goals: defaultGoals,
  cornellNotes: {},
  favorites: [],
  mistakeLogs: [],
  dailySessions: [],
  settings: defaultSettings,
  storageVersion: STORAGE_VERSION,
}

function generateWordId(term: string, category: WordCategory): string {
  const base = `${term.toLowerCase().replace(/\s+/g, '-')}-${category}`
  return `${base}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
}

export const useVocabStore = create<VocabStoreState & VocabStoreActions>()(
  persist(
    (set, get) => ({
      ...initialState,
      initialized: false,

      initialize: () => {
        const state = get()
        if (state.words.length === 0) {
          set({ words: getSeedWords(), initialized: true })
        } else {
          set({ initialized: true })
        }
      },

      setInitialized: (value) => set({ initialized: value }),

      getAllWords: () => {
        const state = get()
        return [...state.words, ...state.customWords]
      },

      getWordById: (id) => {
        const state = get()
        return state.words.find((w) => w.id === id) || state.customWords.find((w) => w.id === id)
      },

      markWordStudied: (wordId, isCorrect) => {
        const state = get()
        const today = getToday()
        const record = state.learningRecords[wordId]
        const existingReview = state.reviewItems.find((r) => r.wordId === wordId)
        const stage = existingReview?.stage ?? -1

        const newRecord: LearningRecord = record
          ? {
              ...record,
              lastReviewedAt: today,
              reviewCount: record.reviewCount + 1,
              correctStreak: isCorrect ? record.correctStreak + 1 : 0,
              status: isCorrect && record.correctStreak + 1 >= 3 ? 'mastered' : 'learning',
            }
          : {
              wordId,
              firstLearnedAt: today,
              lastReviewedAt: today,
              reviewCount: 1,
              correctStreak: isCorrect ? 1 : 0,
              status: isCorrect ? 'learning' : 'learning',
            }

        const nextReview = scheduleReview(wordId, stage, isCorrect)
        const updatedReviews = state.reviewItems.filter((r) => r.wordId !== wordId)
        updatedReviews.push(nextReview)

        set({
          learningRecords: { ...state.learningRecords, [wordId]: newRecord },
          reviewItems: updatedReviews,
        })
      },

      addToFavorites: (wordId) => {
        const state = get()
        if (!state.favorites.includes(wordId)) {
          set({ favorites: [...state.favorites, wordId] })
        }
      },

      removeFromFavorites: (wordId) => {
        const state = get()
        set({ favorites: state.favorites.filter((id) => id !== wordId) })
      },

      toggleFavorite: (wordId) => {
        const state = get()
        if (state.favorites.includes(wordId)) {
          set({ favorites: state.favorites.filter((id) => id !== wordId) })
        } else {
          set({ favorites: [...state.favorites, wordId] })
        }
      },

      isFavorite: (wordId) => get().favorites.includes(wordId),

      addMistake: (mistake) => {
        const state = get()
        const newMistake: MistakeLog = {
          ...mistake,
          id: `${mistake.wordId}-${Date.now()}`,
          occurredAt: new Date().toISOString(),
        }
        set({ mistakeLogs: [newMistake, ...state.mistakeLogs] })
      },

      removeMistake: (id) => {
        const state = get()
        set({ mistakeLogs: state.mistakeLogs.filter((m) => m.id !== id) })
      },

      addCustomWord: (word) => {
        const state = get()
        const newWord: CustomWord = {
          ...word,
          id: generateWordId(word.term, word.category),
          isCustom: true,
          addedAt: new Date().toISOString(),
        }
        set({ customWords: [...state.customWords, newWord] })
      },

      removeCustomWord: (id) => {
        const state = get()
        set({ customWords: state.customWords.filter((w) => w.id !== id) })
      },

      saveCornellNote: (wordId, note) => {
        const state = get()
        const existing = state.cornellNotes[wordId]
        const updated: CornellNote = {
          wordId,
          cues: note.cues ?? existing?.cues ?? '',
          notes: note.notes ?? existing?.notes ?? '',
          summary: note.summary ?? existing?.summary ?? '',
          updatedAt: new Date().toISOString(),
        }
        set({ cornellNotes: { ...state.cornellNotes, [wordId]: updated } })
      },

      updateGoal: (goal) => {
        const state = get()
        set({
          goals: state.goals.map((g) => (g.category === goal.category ? { ...goal } : g)),
        })
      },

      updateSettings: (settings) => {
        const state = get()
        set({ settings: { ...state.settings, ...settings } })
      },

      completeSession: (minutes, newWords, reviews) => {
        const state = get()
        const today = getToday()
        const existingIndex = state.dailySessions.findIndex((s) => s.date === today)

        let sessions: DailySession[]
        if (existingIndex >= 0) {
          const existing = state.dailySessions[existingIndex]
          sessions = [...state.dailySessions]
          sessions[existingIndex] = {
            ...existing,
            newWordsStudied: existing.newWordsStudied + newWords,
            reviewsCompleted: existing.reviewsCompleted + reviews,
            minutesSpent: existing.minutesSpent + minutes,
            completed: true,
          }
        } else {
          sessions = [
            ...state.dailySessions,
            {
              date: today,
              newWordsStudied: newWords,
              reviewsCompleted: reviews,
              minutesSpent: minutes,
              completed: true,
            },
          ]
        }

        set({ dailySessions: sessions })
      },

      importWords: (words) => {
        const state = get()
        const existingIds = new Set(state.words.map((w) => w.id))
        const existingTerms = new Set(state.words.map((w) => `${w.term}-${w.pos}`))
        const newWords = words.filter(
          (w) => !existingIds.has(w.id) && !existingTerms.has(`${w.term}-${w.pos}`),
        )
        set({ words: [...state.words, ...newWords] })
      },

      importData: (data) => {
        const state = get()
        set({
          words: data.words ?? state.words,
          customWords: data.customWords ?? state.customWords,
          learningRecords: data.learningRecords ?? state.learningRecords,
          reviewItems: data.reviewItems ?? state.reviewItems,
          goals: data.goals ?? state.goals,
          cornellNotes: data.cornellNotes ?? state.cornellNotes,
          favorites: data.favorites ?? state.favorites,
          mistakeLogs: data.mistakeLogs ?? state.mistakeLogs,
          dailySessions: data.dailySessions ?? state.dailySessions,
          settings: data.settings ? { ...state.settings, ...data.settings } : state.settings,
        })
      },

      exportData: () => {
        const state = get()
        return {
          words: state.words,
          customWords: state.customWords,
          learningRecords: state.learningRecords,
          reviewItems: state.reviewItems,
          goals: state.goals,
          cornellNotes: state.cornellNotes,
          favorites: state.favorites,
          mistakeLogs: state.mistakeLogs,
          dailySessions: state.dailySessions,
          settings: state.settings,
          exportedAt: new Date().toISOString(),
        }
      },

      resetProgress: () => {
        set({
          learningRecords: {},
          reviewItems: [],
          cornellNotes: {},
          favorites: [],
          mistakeLogs: [],
          dailySessions: [],
        })
      },
    }),
    {
      name: STORAGE_KEY,
      version: STORAGE_VERSION,
      migrate: (persistedState, version) => {
        if (version < STORAGE_VERSION) {
          return runMigrations(persistedState)
        }
        return persistedState
      },
      partialize: (state) => ({
        words: state.words,
        customWords: state.customWords,
        learningRecords: state.learningRecords,
        reviewItems: state.reviewItems,
        goals: state.goals,
        cornellNotes: state.cornellNotes,
        favorites: state.favorites,
        mistakeLogs: state.mistakeLogs,
        dailySessions: state.dailySessions,
        settings: state.settings,
        storageVersion: state.storageVersion,
      }),
    },
  ),
)
