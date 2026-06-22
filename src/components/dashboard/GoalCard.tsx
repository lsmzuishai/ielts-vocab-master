import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import type { UserGoal, WordCategory } from '../../models/types'

interface GoalCardProps {
  goal: UserGoal
  totalWords: number
  mastered: number
  onToggle: () => void
}

const categoryLabels: Record<WordCategory, string> = {
  junior: '初中词汇',
  'high-school': '高中词汇',
  cet4: '四级词汇',
  ielts: '雅思核心',
}

export function GoalCard({ goal, totalWords, mastered, onToggle }: GoalCardProps) {
  const progress = totalWords > 0 ? Math.round((mastered / totalWords) * 100) : 0

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-serif text-lg font-semibold">{categoryLabels[goal.category]}</h3>
            <Badge variant={goal.active ? 'success' : 'muted'}>{goal.active ? '进行中' : '未启用'}</Badge>
          </div>
          <p className="text-sm text-ink-muted">
            每日新词 {goal.dailyNewWords} · 每日复习上限 {goal.dailyReviewLimit}
          </p>
        </div>
        <button
          onClick={onToggle}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            goal.active ? 'bg-accent' : 'bg-ink-muted/30'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-cream transition-transform ${
              goal.active ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-ink-muted">已掌握 {mastered}/{totalWords}</span>
          <span className="font-mono text-accent">{progress}%</span>
        </div>
        <div className="h-2 rounded-full bg-cream-dark dark:bg-dark-surface overflow-hidden">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </Card>
  )
}
