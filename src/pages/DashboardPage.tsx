import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Stats } from '../components/dashboard/Stats'
import { GoalCard } from '../components/dashboard/GoalCard'
import { useVocabStore } from '../store/useVocabStore'
import { getProgressStats, getStreak } from '../algorithms/daily-queue'
import { getToday } from '../algorithms/ebbinghaus'
import { BookOpen, ArrowRight } from 'lucide-react'

export function DashboardPage() {
  const store = useVocabStore()
  const words = store.getAllWords()
  const stats = getProgressStats(words, store.learningRecords)
  const streak = getStreak(store.dailySessions)
  const today = store.dailySessions.find((s) => s.date === getToday())

  return (
    <div className="space-y-10 pb-20 sm:pb-0">
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="label-caps mb-2">今日概览</p>
            <h1 className="section-title">
              继续你的<span className="handwritten text-accent">词汇之旅</span>
            </h1>
          </div>
          <Link to="/study">
            <Button size="lg">
              <BookOpen size={20} />
              开始学习
              <ArrowRight size={18} />
            </Button>
          </Link>
        </div>

        <Stats
          streak={streak}
          todayMinutes={today?.minutesSpent ?? 0}
          todayNewWords={today?.newWordsStudied ?? 0}
          todayReviews={today?.reviewsCompleted ?? 0}
          totalMastered={stats.mastered}
          totalWords={stats.total}
        />
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold">学习目标</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {store.goals.map((goal) => {
            const categoryWords = words.filter((w) => w.category === goal.category)
            const mastered = categoryWords.filter(
              (w) => store.learningRecords[w.id]?.status === 'mastered',
            ).length
            return (
              <GoalCard
                key={goal.category}
                goal={goal}
                totalWords={categoryWords.length}
                mastered={mastered}
                onToggle={() =>
                  store.updateGoal({ ...goal, active: !goal.active })
                }
              />
            )
          })}
        </div>
      </section>

      <section className="grid sm:grid-cols-2 gap-4">
        <div className="editorial-card">
          <h3 className="font-serif text-xl mb-2">艾宾浩斯遗忘曲线</h3>
          <p className="text-ink-muted">基于 1、2、4、7、15、30 天间隔的科学复习，对抗遗忘。</p>
          <Link to="/methods" className="inline-flex items-center gap-1 text-accent mt-4 hover:underline">
            了解更多 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="editorial-card">
          <h3 className="font-serif text-xl mb-2">康奈尔笔记法</h3>
          <p className="text-ink-muted">为每个单词记录线索、笔记与总结，建立深层记忆连接。</p>
          <Link to="/methods" className="inline-flex items-center gap-1 text-accent mt-4 hover:underline">
            了解更多 <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  )
}
