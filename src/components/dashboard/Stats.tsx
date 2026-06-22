import { Card } from '../ui/Card'
import { Flame, Clock, BookOpen, Target } from 'lucide-react'

interface StatsProps {
  streak: number
  todayMinutes: number
  todayNewWords: number
  todayReviews: number
  totalMastered: number
  totalWords: number
}

export function Stats({
  streak,
  todayMinutes,
  todayNewWords,
  todayReviews,
  totalMastered,
  totalWords,
}: StatsProps) {
  const items = [
    { icon: Flame, label: '连续打卡', value: `${streak} 天`, color: 'text-accent' },
    { icon: Clock, label: '今日时长', value: `${todayMinutes} 分钟`, color: 'text-success' },
    { icon: BookOpen, label: '今日新词/复习', value: `${todayNewWords}/${todayReviews}`, color: 'text-ink' },
    { icon: Target, label: '累计掌握', value: `${totalMastered}/${totalWords}`, color: 'text-danger' },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map(({ icon: Icon, label, value, color }) => (
        <Card key={label} className="flex flex-col gap-2">
          <Icon className={`${color}`} size={24} />
          <p className="text-sm text-ink-muted">{label}</p>
          <p className="font-serif text-2xl font-semibold">{value}</p>
        </Card>
      ))}
    </div>
  )
}
