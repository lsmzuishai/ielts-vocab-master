import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Flashcard } from '../components/study/Flashcard'
import { ReviewControls } from '../components/study/ReviewControls'
import { CornellNoteEditor } from '../components/study/CornellNoteEditor'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useVocabStore } from '../store/useVocabStore'
import { buildDailyQueue } from '../algorithms/daily-queue'
import { getToday } from '../algorithms/ebbinghaus'
import { CheckCircle, PartyPopper } from 'lucide-react'

export function StudyPage() {
  const store = useVocabStore()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [showNote, setShowNote] = useState(false)
  const [sessionStats, setSessionStats] = useState({ newWords: 0, reviews: 0 })
  const [minutesSpent, setMinutesSpent] = useState(1)
  const startTimeRef = useRef(0)

  const words = store.getAllWords()
  const queue = useMemo(
    () => buildDailyQueue(words, store.learningRecords, store.reviewItems, store.goals),
    [words, store.learningRecords, store.reviewItems, store.goals],
  )

  useEffect(() => {
    if (!store.initialized) store.initialize()
    if (startTimeRef.current === 0) {
      startTimeRef.current = Date.now()
    }
  }, [store])

  useEffect(() => {
    if (index >= queue.length && startTimeRef.current > 0) {
      setMinutesSpent(Math.max(1, Math.round((Date.now() - startTimeRef.current) / 60000)))
    }
  }, [index, queue.length])

  const current = queue[index]
  const word = current ? store.getWordById(current.wordId) : undefined

  const handleReview = (isCorrect: boolean) => {
    if (!current || !word) return
    store.markWordStudied(word.id, isCorrect)
    setSessionStats((s) => ({
      newWords: s.newWords + (current.type === 'new' && isCorrect ? 1 : 0),
      reviews: s.reviews + (current.type === 'review' ? 1 : 0),
    }))
    setShowNote(false)
    setIndex((i) => i + 1)
  }

  const handleFinish = () => {
    store.completeSession(minutesSpent, sessionStats.newWords, sessionStats.reviews)
    navigate('/')
  }

  if (queue.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <PartyPopper size={64} className="mx-auto text-accent" />
        <h1 className="section-title">今日任务已完成</h1>
        <p className="text-ink-muted">太棒了！明天再来复习巩固吧。</p>
        <Button onClick={() => navigate('/')}>返回首页</Button>
      </div>
    )
  }

  if (!current || !word) {
    return null
  }

  if (index >= queue.length) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <CheckCircle size={64} className="mx-auto text-success" />
        <h1 className="section-title">本轮学习结束</h1>
        <Card className="max-w-sm mx-auto">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-serif">{sessionStats.newWords}</p>
              <p className="text-xs text-ink-muted">新词</p>
            </div>
            <div>
              <p className="text-2xl font-serif">{sessionStats.reviews}</p>
              <p className="text-xs text-ink-muted">复习</p>
            </div>
            <div>
              <p className="text-2xl font-serif">{minutesSpent}</p>
              <p className="text-xs text-ink-muted">分钟</p>
            </div>
          </div>
        </Card>
        <div className="flex justify-center gap-3">
          <Button variant="secondary" onClick={() => setIndex(0)}>再来一轮</Button>
          <Button onClick={handleFinish}>完成打卡</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24">
      <div className="flex items-center justify-between">
        <div>
          <p className="label-caps">每日学习 · {getToday()}</p>
          <p className="text-sm text-ink-muted">进度 {index + 1} / {queue.length}</p>
        </div>
        <button
          onClick={() => setShowNote(true)}
          className="text-sm text-accent hover:underline"
        >
          康奈尔笔记
        </button>
      </div>

      <div className="h-1.5 rounded-full bg-cream-dark dark:bg-dark-surface overflow-hidden">
        <div
          className="h-full rounded-full bg-accent transition-all"
          style={{ width: `${((index) / queue.length) * 100}%` }}
        />
      </div>

      <Flashcard
        word={word}
        type={current.type}
        isFavorite={store.isFavorite(word.id)}
        onFavorite={() => store.toggleFavorite(word.id)}
      />

      <ReviewControls
        onCorrect={() => handleReview(true)}
        onIncorrect={() => {
          store.addMistake({ wordId: word.id, mistakeType: 'meaning', userAnswer: 'unknown' })
          handleReview(false)
        }}
        onNote={() => setShowNote(true)}
      />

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
