import { useState } from 'react'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Volume2, Eye, EyeOff, Bookmark } from 'lucide-react'
import type { Word } from '../../models/types'

interface FlashcardProps {
  word: Word
  isFavorite: boolean
  type: 'new' | 'review'
  onFavorite: () => void
}

export function Flashcard({ word, isFavorite, type, onFavorite }: FlashcardProps) {
  const [showBack, setShowBack] = useState(false)

  const playAudio = () => {
    if (!word.term) return
    const utterance = new SpeechSynthesisUtterance(word.term)
    utterance.lang = 'en-US'
    utterance.rate = 0.85
    window.speechSynthesis.speak(utterance)
  }

  return (
    <Card className="relative flex flex-col gap-6 min-h-[360px] justify-center">
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <Badge variant={type === 'new' ? 'accent' : 'success'}>{type === 'new' ? '新词' : '复习'}</Badge>
        <button
          onClick={onFavorite}
          className={`p-2 rounded-full transition-colors ${
            isFavorite ? 'text-accent bg-accent-soft' : 'text-ink-muted hover:bg-cream-dark'
          }`}
          title={isFavorite ? '取消收藏' : '收藏'}
        >
          <Bookmark size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="text-center space-y-4">
        <h2 className="font-serif text-5xl sm:text-6xl font-bold tracking-tight">{word.term}</h2>
        <div className="flex items-center justify-center gap-3 text-ink-muted">
          <span className="font-mono text-lg">{word.phonetic}</span>
          <button
            onClick={playAudio}
            className="p-2 rounded-full hover:bg-cream-dark dark:hover:bg-dark-surface transition-colors"
            title="发音"
          >
            <Volume2 size={20} />
          </button>
        </div>
      </div>

      {showBack ? (
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
          <div className="text-center">
            <p className="font-serif text-xl text-accent mb-1">{word.translation}</p>
            <p className="text-ink-muted">{word.definition}</p>
          </div>
          {word.example && (
            <div className="bg-cream-dark/50 dark:bg-dark-surface/50 rounded-xl p-4 space-y-2">
              <p className="font-serif italic">"{word.example}"</p>
              <p className="text-sm text-ink-muted">{word.exampleTranslation}</p>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => setShowBack(true)}
          className="mx-auto flex items-center gap-2 text-sm text-ink-muted hover:text-accent transition-colors"
        >
          <Eye size={16} />
          显示释义
        </button>
      )}

      {showBack && (
        <button
          onClick={() => setShowBack(false)}
          className="mx-auto flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition-colors"
        >
          <EyeOff size={16} />
          隐藏释义
        </button>
      )}
    </Card>
  )
}
