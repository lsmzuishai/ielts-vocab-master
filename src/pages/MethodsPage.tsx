import { Card } from '../components/ui/Card'

const methods = [
  {
    title: '艾宾浩斯遗忘曲线',
    subtitle: 'Ebbinghaus Forgetting Curve',
    intro: '遗忘在学习后 20 分钟开始，1 小时后保留约 44%，1 天后仅剩 34%。',
    points: [
      '第 1 次复习：学习后 1 天',
      '第 2 次复习：学习后 2 天',
      '第 3 次复习：学习后 4 天',
      '第 4 次复习：学习后 7 天',
      '第 5 次复习：学习后 15 天',
      '第 6 次复习：学习后 30 天',
    ],
    tip: '应用会在你每次“认识”单词后自动按此间隔安排复习；若答错，则回退一个阶段重新巩固。',
  },
  {
    title: '康奈尔笔记法',
    subtitle: 'Cornell Note-Taking System',
    intro: '将页面分为三栏：线索、笔记、总结，帮助提取和回顾关键信息。',
    points: [
      '线索栏：记录词根、同义词、反义词或助记提示',
      '笔记栏：写下例句、搭配和用法细节',
      '总结栏：用一句话概括该词的核心含义',
    ],
    tip: '每个单词详情页都内置了康奈尔笔记模板，随时记录你的理解。',
  },
  {
    title: '番茄工作法',
    subtitle: 'Pomodoro Technique',
    intro: '将学习时间切分为 25 分钟专注 + 5 分钟休息的循环，减少疲劳、提升专注。',
    points: [
      '设定一个具体任务，例如“学习 20 个新词”',
      '开启 25 分钟番茄钟，期间不切换应用',
      '完成后休息 5 分钟，每 4 个番茄钟长休 15 分钟',
    ],
    tip: '可在“番茄钟”页面直接计时，配合每日学习任务使用。',
  },
]

export function MethodsPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-20">
      <div className="text-center">
        <p className="label-caps mb-2">学习方法</p>
        <h1 className="section-title">三种方法，一套<span className="handwritten text-accent">高效记忆系统</span></h1>
      </div>

      <div className="space-y-6">
        {methods.map((m, idx) => (
          <Card key={m.title} className="space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-3xl text-accent/40">0{idx + 1}</span>
              <div>
                <h2 className="font-serif text-2xl font-semibold">{m.title}</h2>
                <p className="handwritten text-ink-muted">{m.subtitle}</p>
              </div>
            </div>

            <p className="text-ink-light">{m.intro}</p>

            <ul className="space-y-2">
              {m.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="bg-accent-soft/50 dark:bg-accent/10 rounded-xl p-4 text-sm">
              <span className="font-semibold">小贴士：</span> {m.tip}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
