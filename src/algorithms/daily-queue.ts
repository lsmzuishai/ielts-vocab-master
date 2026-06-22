import type { Word, LearningRecord, ReviewItem, UserGoal } from '../models/types'
import { getToday, isOverdue } from './ebbinghaus'

export interface DailyQueueItem {
  wordId: string
  type: 'new' | 'review'
}

export function buildDailyQueue(
  words: Word[],
  records: Record<string, LearningRecord>,
  reviews: ReviewItem[],
  goals: UserGoal[],
): DailyQueueItem[] {
  const today = getToday()
  const activeCategories = new Set(goals.filter((g) => g.active).map((g) => g.category))

  // 1. Select new words
  const newWordLimit = goals.reduce((sum, g) => sum + (g.active ? g.dailyNewWords : 0), 0)
  const categoryOrder: Word['category'][] = ['junior', 'high-school', 'cet4', 'ielts']
  const categorizedNew = words
    .filter((w) => !records[w.id] && activeCategories.has(w.category))
    .sort((a, b) => {
      const idxA = categoryOrder.indexOf(a.category)
      const idxB = categoryOrder.indexOf(b.category)
      return idxA - idxB
    })

  const selectedNew = categorizedNew.slice(0, Math.max(newWordLimit, 5))

  // 2. Select due reviews
  const reviewLimit = goals.reduce((sum, g) => sum + (g.active ? g.dailyReviewLimit : 0), 0)
  const dueReviews = reviews
    .filter((r) => r.scheduledFor <= today)
    .sort((a, b) => {
      const overdueA = isOverdue(a.scheduledFor) ? 1 : 0
      const overdueB = isOverdue(b.scheduledFor) ? 1 : 0
      if (overdueA !== overdueB) return overdueB - overdueA
      return a.scheduledFor.localeCompare(b.scheduledFor)
    })

  const selectedReviews = dueReviews.slice(0, Math.max(reviewLimit, 10))

  // 3. Interleave new and review items roughly 1:2
  const queue: DailyQueueItem[] = []
  let newIdx = 0
  let reviewIdx = 0

  while (newIdx < selectedNew.length || reviewIdx < selectedReviews.length) {
    for (let i = 0; i < 2 && reviewIdx < selectedReviews.length; i++) {
      queue.push({ wordId: selectedReviews[reviewIdx].wordId, type: 'review' })
      reviewIdx++
    }
    if (newIdx < selectedNew.length) {
      queue.push({ wordId: selectedNew[newIdx].id, type: 'new' })
      newIdx++
    }
  }

  return queue
}

export function getProgressStats(
  words: Word[],
  records: Record<string, LearningRecord>,
) {
  const total = words.length
  const mastered = Object.values(records).filter((r) => r.status === 'mastered').length
  const learning = Object.values(records).filter((r) => r.status === 'learning').length
  const newWords = total - Object.keys(records).length

  return {
    total,
    mastered,
    learning,
    newWords,
    masteryRate: total > 0 ? Math.round((mastered / total) * 100) : 0,
  }
}

export function getStreak(sessions: { date: string; completed: boolean }[]): number {
  const completedDates = new Set(
    sessions.filter((s) => s.completed).map((s) => s.date),
  )
  let streak = 0
  const today = getToday()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  // Check today or yesterday as starting point
  const startDate = completedDates.has(today) ? new Date(today) : yesterday

  for (let d = new Date(startDate); ; d.setDate(d.getDate() - 1)) {
    if (completedDates.has(d.toISOString().split('T')[0])) {
      streak++
    } else {
      break
    }
  }

  return streak
}
