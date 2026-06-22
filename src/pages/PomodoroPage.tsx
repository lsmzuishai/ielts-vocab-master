import { PomodoroTimer } from '../components/pomodoro/PomodoroTimer'
import { Card } from '../components/ui/Card'

export function PomodoroPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <div className="text-center">
        <p className="label-caps mb-2">番茄工作法</p>
        <h1 className="section-title">专注 <span className="handwritten text-accent">25 分钟</span>，高效学习</h1>
      </div>

      <PomodoroTimer />

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { title: '专注', desc: '25 分钟全神贯注学习新词或复习。' },
          { title: '短休', desc: '每完成一个番茄钟，休息 5 分钟。' },
          { title: '长休', desc: '完成 4 个番茄钟后，休息 15 分钟。' },
        ].map((item) => (
          <Card key={item.title} className="text-center">
            <h3 className="font-serif text-lg font-semibold mb-1">{item.title}</h3>
            <p className="text-sm text-ink-muted">{item.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
