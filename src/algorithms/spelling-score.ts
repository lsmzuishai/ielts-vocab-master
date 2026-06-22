import type { SpellingResult } from '../models/types'

export function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = []

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i]
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1]
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1,
        )
      }
    }
  }

  return matrix[b.length][a.length]
}

export function scoreSpelling(target: string, input: string): SpellingResult {
  const normalizedTarget = target.trim().toLowerCase()
  const normalizedInput = input.trim().toLowerCase()

  if (normalizedInput.length === 0) {
    return { score: 0, distance: normalizedTarget.length, isCorrect: false }
  }

  const distance = levenshteinDistance(normalizedTarget, normalizedInput)
  const maxLen = Math.max(normalizedTarget.length, normalizedInput.length)

  let score: number
  if (distance === 0) {
    score = 1
  } else if (distance === 1) {
    score = 0.8
  } else if (distance <= maxLen / 3) {
    score = 0.5
  } else {
    score = 0
  }

  return {
    score,
    distance,
    isCorrect: score >= 0.8,
  }
}
