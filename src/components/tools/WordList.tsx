import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Search, ChevronRight } from 'lucide-react'
import type { Word } from '../../models/types'

interface WordListProps {
  words: Word[]
  emptyMessage?: string
}

const categoryLabels: Record<Word['category'], string> = {
  junior: '初中',
  'high-school': '高中',
  cet4: '四级',
  ielts: '雅思',
}

export function WordList({ words, emptyMessage = '暂无词汇' }: WordListProps) {
  const [query, setQuery] = useState('')

  const filtered = words.filter(
    (w) =>
      w.term.toLowerCase().includes(query.toLowerCase()) ||
      w.translation.includes(query) ||
      w.definition.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" size={18} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索单词、释义..."
          className="w-full pl-10 pr-4 py-3 rounded-full border border-border dark:border-border-dark bg-transparent focus:outline-none focus:border-accent"
        />
      </div>

      {filtered.length === 0 ? (
        <Card className="text-center py-12 text-ink-muted">{emptyMessage}</Card>
      ) : (
        <div className="grid gap-3">
          {filtered.map((word) => (
            <Link key={word.id} to={`/word/${word.id}`}>
              <Card className="flex items-center justify-between group hover:border-accent transition-colors">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-serif text-lg font-semibold">{word.term}</h4>
                    <p className="text-sm text-ink-muted">{word.translation}</p>
                  </div>
                  <Badge variant="muted">{categoryLabels[word.category]}</Badge>
                </div>
                <ChevronRight className="text-ink-muted group-hover:text-accent transition-colors" size={20} />
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
