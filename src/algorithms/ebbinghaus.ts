import type { ReviewItem } from '../models/types'

// Ebbinghaus review intervals in days
export const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15, 30]

export function getNextReviewDate(stage: number): string {
  const days = EBBINGHAUS_INTERVALS[Math.min(stage, EBBINGHAUS_INTERVALS.length - 1)]
  const date = new Date()
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

export function scheduleReview(
  wordId: string,
  currentStage: number,
  isCorrect: boolean,
): ReviewItem {
  let nextStage: number
  if (isCorrect) {
    nextStage = Math.min(currentStage + 1, EBBINGHAUS_INTERVALS.length - 1)
  } else {
    nextStage = Math.max(currentStage - 1, 0)
  }

  return {
    wordId,
    stage: nextStage,
    scheduledFor: getNextReviewDate(nextStage),
  }
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0]
}

export function getToday(): string {
  return formatDate(new Date())
}

export function addDays(dateStr: string, days: number): string {
  const date = new Date(dateStr)
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

export function isOverdue(scheduledFor: string): boolean {
  return scheduledFor < getToday()
}

export function daysUntil(dateStr: string): number {
  const today = new Date(getToday())
  const target = new Date(dateStr)
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}
