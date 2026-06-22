export type WordCategory = 'junior' | 'high-school' | 'cet4' | 'ielts'

export interface Word {
  id: string
  term: string
  phonetic?: string
  definition: string
  translation: string
  pos: string
  category: WordCategory
  tags: string[]
  example?: string
  exampleTranslation?: string
}

export interface CustomWord extends Word {
  isCustom: true
  addedAt: string
}

export type StudyStatus = 'new' | 'learning' | 'mastered'

export interface LearningRecord {
  wordId: string
  firstLearnedAt: string
  lastReviewedAt?: string
  reviewCount: number
  correctStreak: number
  status: StudyStatus
}

export interface ReviewItem {
  wordId: string
  scheduledFor: string
  stage: number
}

export interface UserGoal {
  category: WordCategory
  dailyNewWords: number
  dailyReviewLimit: number
  targetDate?: string
  active: boolean
}

export interface CornellNote {
  wordId: string
  cues: string
  notes: string
  summary: string
  updatedAt: string
}

export interface MistakeLog {
  id: string
  wordId: string
  mistakeType: 'spelling' | 'meaning' | 'usage'
  userAnswer: string
  occurredAt: string
}

export interface DailySession {
  date: string
  newWordsStudied: number
  reviewsCompleted: number
  minutesSpent: number
  completed: boolean
}

export interface StudySettings {
  reminderEnabled: boolean
  reminderTime: string
  autoPlayAudio: boolean
  theme: 'light' | 'dark' | 'auto'
}

export interface VocabState {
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
}

export interface SpellingResult {
  score: number
  distance: number
  isCorrect: boolean
}
