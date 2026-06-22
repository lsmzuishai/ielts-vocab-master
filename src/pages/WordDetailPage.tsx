import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { CornellNoteEditor } from '../components/study/CornellNoteEditor'
import { useVocabStore } from '../store/useVocabStore'
import { Bookmark, ArrowLeft, Volume2, Pencil } from 'lucide-react'

export function WordDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const store = useVocabStore()
  const word = id ? store.getWordById(id) : undefined
  const record = id ? store.learningRecords[id] : undefined
  const [showNote, setShowNote] = useState(false)

  if (!word) {
    return (
      <div className="text-center py-20">
        <p className="text-ink-muted">未找到该单词</p>
        <Button onClick={() => navigate('/')} className="mt-4">返回首页</Button>
      </div>
    )
  }

  const playAudio = () => {
    const utterance = new SpeechSynthesisUtterance(word.term)
    utterance.lang = 'en-US'
    utterance.rate = 0.85
    window.speechSynthesis.speak(utterance)
  }

  const categoryLabels: Record<typeof word.category, string> = {
    junior: '初中',
    'high-school': '高中',
    cet4: '四级',
    ielts: '雅思',
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-20">
      <div className="flex items-center gap-2">
        <button onClick={() => navigate(-1)} className="text-ink-muted hover:text-ink">
          <ArrowLeft size={20} />
        </button>
        <span className="text-sm text-ink-muted">单词详情</span>
      </div>

      <Card className="space-y-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="font-serif text-5xl font-bold mb-2">{word.term}</h1>
            <div className="flex items-center gap-3">
              <span className="font-mono text-lg text-ink-muted">{word.phonetic}</span>
              <button
                onClick={playAudio}
                className="p-2 rounded-full hover:bg-cream-dark dark:hover:bg-dark-surface transition-colors"
              >
                <Volume2 size={18} />
              </button>
            </div>
          </div>
          <button
            onClick={() => store.toggleFavorite(word.id)}
            className={`p-3 rounded-full transition-colors ${
              store.isFavorite(word.id) ? 'text-accent bg-accent-soft' : 'text-ink-muted hover:bg-cream-dark'
            }`}
          >
            <Bookmark size={22} fill={store.isFavorite(word.id) ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="accent">{categoryLabels[word.category]}</Badge>
          <Badge variant="muted">{word.pos}</Badge>
          {word.tags.map((tag) => (
            <Badge key={tag} variant="muted">{tag}</Badge>
          ))}
        </div>

        <div className="space-y-2">
          <p className="font-serif text-2xl text-accent">{word.translation}</p>
          <p className="text-ink-muted">{word.definition}</p>
        </div>

        {word.example && (
          <div className="bg-cream-dark/50 dark:bg-dark-surface/50 rounded-xl p-4 space-y-2">
            <p className="font-serif italic">"{word.example}"</p>
            <p className="text-sm text-ink-muted">{word.exampleTranslation}</p>
          </div>
        )}

        {record && (
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border dark:border-border-dark">
            <div>
              <p className="text-xs text-ink-muted">首次学习</p>
              <p className="font-mono">{record.firstLearnedAt}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">复习次数</p>
              <p className="font-mono">{record.reviewCount}</p>
            </div>
            <div>
              <p className="text-xs text-ink-muted">状态</p>
              <p className="font-mono">{record.status === 'mastered' ? '已掌握' : '学习中'}</p>
            </div>
          </div>
        )}

        <div className="flex gap-3">
          <Link to={`/study?focus=${word.id}`} className="flex-1">
            <Button variant="primary" className="w-full">去学习</Button>
          </Link>
          <Button variant="secondary" onClick={() => setShowNote(!showNote)} className="flex-1">
            <Pencil size={16} /> {showNote ? '收起笔记' : '编辑笔记'}
          </Button>
        </div>
      </Card>

      {showNote && (
        <CornellNoteEditor
          wordId={word.id}
          initial={store.cornellNotes[word.id]}
          onSave={() => setShowNote(false)}
        />
      )}
    </div>
  )
}
