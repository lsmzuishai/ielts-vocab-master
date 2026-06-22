import { useState } from 'react'
import { WordList } from '../components/tools/WordList'
import { SpellingDrill } from '../components/tools/SpellingDrill'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { useVocabStore } from '../store/useVocabStore'
import type { WordCategory } from '../models/types'
import { Heart, AlertCircle, PenTool, Library, Trash2 } from 'lucide-react'

const tabs = [
  { key: 'favorites', label: '收藏夹', icon: Heart },
  { key: 'mistakes', label: '错题本', icon: AlertCircle },
  { key: 'spelling', label: '拼写练习', icon: PenTool },
  { key: 'custom', label: '自定义词库', icon: Library },
]

export function ToolsPage() {
  const store = useVocabStore()
  const [activeTab, setActiveTab] = useState('favorites')
  const [customForm, setCustomForm] = useState({
    term: '',
    phonetic: '',
    translation: '',
    definition: '',
    pos: 'noun',
    category: 'ielts' as WordCategory,
    tags: '',
    example: '',
    exampleTranslation: '',
  })

  const words = store.getAllWords()
  const favoriteWords = words.filter((w) => store.favorites.includes(w.id))
  const mistakeWordIds = [...new Set(store.mistakeLogs.map((m) => m.wordId))]
  const mistakeWords = words.filter((w) => mistakeWordIds.includes(w.id))

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault()
    if (!customForm.term || !customForm.translation) return
    store.addCustomWord({
      term: customForm.term,
      phonetic: customForm.phonetic || undefined,
      translation: customForm.translation,
      definition: customForm.definition || customForm.translation,
      pos: customForm.pos,
      category: customForm.category,
      tags: customForm.tags.split(/[,，;；]/).map((t) => t.trim()).filter(Boolean),
      example: customForm.example || undefined,
      exampleTranslation: customForm.exampleTranslation || undefined,
    })
    setCustomForm({
      term: '',
      phonetic: '',
      translation: '',
      definition: '',
      pos: 'noun',
      category: 'ielts',
      tags: '',
      example: '',
      exampleTranslation: '',
    })
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'favorites':
        return <WordList words={favoriteWords} emptyMessage="还没有收藏单词，去学习时点击收藏吧" />
      case 'mistakes':
        return (
          <div className="space-y-4">
            {store.mistakeLogs.map((log) => {
              const word = store.getWordById(log.wordId)
              if (!word) return null
              return (
                <Card key={log.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-serif text-lg font-semibold">{word.term}</p>
                    <p className="text-sm text-ink-muted">{word.translation} · {new Date(log.occurredAt).toLocaleDateString('zh-CN')}</p>
                  </div>
                  <button
                    onClick={() => store.removeMistake(log.id)}
                    className="p-2 text-ink-muted hover:text-danger transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </Card>
              )
            })}
            {store.mistakeLogs.length === 0 && (
              <Card className="text-center py-12 text-ink-muted">错题本空空如也，继续保持！</Card>
            )}
          </div>
        )
      case 'spelling':
        return <SpellingDrill words={favoriteWords.length > 0 ? favoriteWords : mistakeWords.length > 0 ? mistakeWords : words.slice(0, 50)} />
      case 'custom':
        return (
          <div className="space-y-6">
            <Card className="space-y-4">
              <p className="label-caps">添加自定义单词</p>
              <form onSubmit={handleAddCustom} className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="单词 *"
                  value={customForm.term}
                  onChange={(e) => setCustomForm({ ...customForm, term: e.target.value })}
                  required
                />
                <Input
                  placeholder="音标"
                  value={customForm.phonetic}
                  onChange={(e) => setCustomForm({ ...customForm, phonetic: e.target.value })}
                />
                <Input
                  placeholder="中文释义 *"
                  value={customForm.translation}
                  onChange={(e) => setCustomForm({ ...customForm, translation: e.target.value })}
                  required
                />
                <Input
                  placeholder="英文释义"
                  value={customForm.definition}
                  onChange={(e) => setCustomForm({ ...customForm, definition: e.target.value })}
                />
                <select
                  value={customForm.pos}
                  onChange={(e) => setCustomForm({ ...customForm, pos: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-border dark:border-border-dark bg-transparent"
                >
                  <option value="noun">名词</option>
                  <option value="verb">动词</option>
                  <option value="adjective">形容词</option>
                  <option value="adverb">副词</option>
                  <option value="phrase">短语</option>
                </select>
                <select
                  value={customForm.category}
                  onChange={(e) => setCustomForm({ ...customForm, category: e.target.value as WordCategory })}
                  className="w-full px-4 py-3 rounded-xl border border-border dark:border-border-dark bg-transparent"
                >
                  <option value="junior">初中</option>
                  <option value="high-school">高中</option>
                  <option value="cet4">四级</option>
                  <option value="ielts">雅思</option>
                </select>
                <Input
                  placeholder="标签，用逗号分隔"
                  value={customForm.tags}
                  onChange={(e) => setCustomForm({ ...customForm, tags: e.target.value })}
                />
                <Input
                  placeholder="例句"
                  value={customForm.example}
                  onChange={(e) => setCustomForm({ ...customForm, example: e.target.value })}
                />
                <Input
                  placeholder="例句翻译"
                  value={customForm.exampleTranslation}
                  onChange={(e) => setCustomForm({ ...customForm, exampleTranslation: e.target.value })}
                />
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full">添加单词</Button>
                </div>
              </form>
            </Card>
            <WordList words={store.customWords} emptyMessage="还没有自定义单词" />
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6 pb-20">
      <div>
        <p className="label-caps mb-2">词汇工具</p>
        <h1 className="section-title">你的<span className="handwritten text-accent">学习工具箱</span></h1>
      </div>

      <div className="flex overflow-x-auto gap-2 pb-2">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              activeTab === key
                ? 'bg-ink text-cream dark:bg-cream dark:text-ink'
                : 'border border-border dark:border-border-dark hover:border-accent'
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {renderContent()}
    </div>
  )
}
