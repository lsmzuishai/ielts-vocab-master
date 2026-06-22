export const STORAGE_VERSION = 1
export const STORAGE_KEY = 'vocab-store-v1'
export const POMODORO_KEY = 'pomodoro-v1'

export interface StorageMigration {
  version: number
  migrate: (state: unknown) => unknown
}

export const migrations: StorageMigration[] = []

export function runMigrations(state: unknown): unknown {
  let current = state
  for (const migration of migrations) {
    const s = current as { storageVersion?: number }
    if ((s?.storageVersion || 0) < migration.version) {
      current = migration.migrate(current)
      if (current && typeof current === 'object') {
        ;(current as { storageVersion: number }).storageVersion = migration.version
      }
    }
  }
  return current
}

export function safeJsonParse<T>(str: string | null, fallback: T): T {
  if (!str) return fallback
  try {
    return JSON.parse(str) as T
  } catch {
    return fallback
  }
}
