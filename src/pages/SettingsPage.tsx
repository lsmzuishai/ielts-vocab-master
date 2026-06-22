import { useState, useRef } from 'react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { ThemeToggle } from '../components/layout/ThemeToggle'
import { useVocabStore } from '../store/useVocabStore'
import { useNotifications } from '../hooks/use-notifications'
import { downloadFile } from '../utils/date-helpers'
import { wordsToCsv, csvToWords } from '../utils/csv-parser'
import { Upload, Download, Trash2, Bell } from 'lucide-react'
import type { WordCategory } from '../models/types'

const categoryLabels: Record<WordCategory, string> = {
  junior: '初中词汇',
  'high-school': '高中词汇',
  cet4: '四级词汇',
  ielts: '雅思核心',
}

export function SettingsPage() {
  const store = useVocabStore()
  const { requestPermission, scheduleReminder } = useNotifications()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState('')

  const handleExportJson = () => {
    const data = store.exportData()
    downloadFile(
      `ielts-vocab-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(data, null, 2),
      'application/json',
    )
  }

  const handleExportCsv = () => {
    const csv = wordsToCsv(store.getAllWords())
    downloadFile(
      `ielts-vocab-words-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
      'text/csv;charset=utf-8;',
    )
  }

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    try {
      if (file.name.endsWith('.csv')) {
        const parsed = csvToWords(text)
        const words = parsed.map((w, i) => ({ ...w, id: `imported-${Date.now()}-${i}` }))
        store.importWords(words)
        setMessage(`成功导入 ${words.length} 个单词`)
      } else {
        const data = JSON.parse(text)
        store.importData(data)
        setMessage('数据导入成功')
      }
    } catch {
      setMessage('导入失败：文件格式错误')
    }
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleReminderChange = async (enabled: boolean) => {
    if (enabled) {
      const permission = await requestPermission()
      if (permission !== 'granted') {
        setMessage('请允许浏览器通知以启用提醒')
        return
      }
      scheduleReminder(store.settings.reminderTime, '学习提醒', '该开始今天的词汇学习啦！')
    }
    store.updateSettings({ reminderEnabled: enabled })
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-20">
      <div>
        <p className="label-caps mb-2">设置</p>
        <h1 className="section-title">定制你的<span className="handwritten text-accent">学习计划</span></h1>
      </div>

      {message && (
        <Card className="bg-accent-soft/50 text-accent text-sm">{message}</Card>
      )}

      <Card className="space-y-6">
        <h2 className="font-serif text-xl font-semibold">每日目标</h2>
        <div className="space-y-4">
          {store.goals.map((goal) => (
            <div
              key={goal.category}
              className={`p-4 rounded-xl border transition-colors ${
                goal.active
                  ? 'border-accent bg-accent-soft/30'
                  : 'border-border dark:border-border-dark'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium">{categoryLabels[goal.category]}</span>
                <button
                  onClick={() => store.updateGoal({ ...goal, active: !goal.active })}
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
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-ink-muted">每日新词</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={goal.dailyNewWords}
                    onChange={(e) =>
                      store.updateGoal({
                        ...goal,
                        dailyNewWords: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-transparent"
                  />
                </div>
                <div>
                  <label className="text-xs text-ink-muted">复习上限</label>
                  <input
                    type="number"
                    min={0}
                    max={200}
                    value={goal.dailyReviewLimit}
                    onChange={(e) =>
                      store.updateGoal({
                        ...goal,
                        dailyReviewLimit: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full mt-1 px-3 py-2 rounded-lg border border-border dark:border-border-dark bg-transparent"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="space-y-6">
        <h2 className="font-serif text-xl font-semibold">外观</h2>
        <div className="flex items-center justify-between">
          <span>主题模式</span>
          <ThemeToggle
            mode={store.settings.theme}
            onChange={(mode) => store.updateSettings({ theme: mode })}
          />
        </div>
      </Card>

      <Card className="space-y-6">
        <h2 className="font-serif text-xl font-semibold">学习提醒</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleReminderChange(!store.settings.reminderEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              store.settings.reminderEnabled ? 'bg-accent' : 'bg-ink-muted/30'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-cream transition-transform ${
                store.settings.reminderEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
          <span className="text-sm">{store.settings.reminderEnabled ? '已开启' : '已关闭'}</span>
        </div>
        <div className="flex items-center gap-3">
          <Bell size={18} className="text-ink-muted" />
          <Input
            type="time"
            value={store.settings.reminderTime}
            onChange={(e) => store.updateSettings({ reminderTime: e.target.value })}
            className="w-auto"
          />
        </div>
      </Card>

      <Card className="space-y-6">
        <h2 className="font-serif text-xl font-semibold">数据管理</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <Button variant="secondary" onClick={handleExportJson}>
            <Download size={16} /> 导出 JSON
          </Button>
          <Button variant="secondary" onClick={handleExportCsv}>
            <Download size={16} /> 导出 CSV
          </Button>
          <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> 导入数据
          </Button>
          <Button variant="danger" onClick={() => {
            if (confirm('确定要清空所有学习进度吗？单词数据会保留。')) {
              store.resetProgress()
              setMessage('学习进度已清空')
            }
          }}>
            <Trash2 size={16} /> 重置进度
          </Button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,.csv"
          onChange={handleImport}
          className="hidden"
        />
        <p className="text-xs text-ink-muted">
          导入 JSON 可恢复完整数据；导入 CSV 仅追加单词。支持格式：term,phonetic,definition,translation,pos,category,tags,example,exampleTranslation
        </p>
      </Card>
    </div>
  )
}
