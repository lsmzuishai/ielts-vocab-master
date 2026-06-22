import { useState } from 'react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { scoreSpelling } from '../../algorithms/spelling-score'
import type { Word } from '../../models/types'

interface SpellingDrillProps {
  words: Word[]
}

export function SpellingDrill({ words }: SpellingDrillProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<ReturnType<typeof scoreSpelling> | null>(null)
  const [history, setHistory] = useState<{ word: Word; correct: boolean }[]>([])

  if (words.length === 0) {
    return <Card className="text-center py-12 text-ink-muted">请先选择要练习的单词</Card>
  }

  const current = words[currentIndex % words.length]

  const handleCheck = () => {
    const res = scoreSpelling(current.term, input)
    setResult(res)
    if (res.isCorrect) {
      setHistory((h) => [...h, { word: current, correct: true }])
    }
  }

  const handleNext = () => {
    setCurrentIndex((i) => i + 1)
    setInput('')
    setResult(null)
  }

  const playAudio = () => {
    const utterance = new SpeechSynthesisUtterance(current.term)
    utterance.lang = 'en-US'
    utterance.rate = 0.85
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="space-y-4">
      <Card className="text-center space-y-6 py-10">
        <p className="label-caps">第 {currentIndex + 1} / {words.length} 词 · 根据发音/释义拼写</p>
        <button
          onClick={playAudio}
          className="mx-auto p-4 rounded-full bg-accent-soft text-accent hover:bg-accent hover:text-cream transition-colors"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
        </button>
        <p className="font-serif text-xl text-ink-muted">{current.translation}</p>

        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (result ? handleNext() : handleCheck())}
          placeholder="输入单词拼写"
          className="text-center text-lg"
        />

        {result && (
          <div className={`text-lg font-medium ${result.isCorrect ? 'text-success' : 'text-danger'}`}>
            {result.isCorrect ? '正确 ✓' : `正确答案：${current.term}`}
          </div>
        )}

        <Button onClick={result ? handleNext : handleCheck} className="w-full sm:w-auto">
          {result ? '下一题' : '检查'}
        </Button>
      </Card>

      {history.length > 0 && (
        <Card className="text-sm text-ink-muted">
          已答对 {history.filter((h) => h.correct).length} / {history.length}
        </Card>
      )}
    </div>
  )
}
