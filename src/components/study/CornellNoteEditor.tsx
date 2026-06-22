import { useState } from 'react'
import { Card } from '../ui/Card'
import { Button } from '../ui/Button'
import { useVocabStore } from '../../store/useVocabStore'
import type { CornellNote } from '../../models/types'

interface CornellNoteEditorProps {
  wordId: string
  initial?: CornellNote
  onSave: () => void
}

export function CornellNoteEditor({ wordId, initial, onSave }: CornellNoteEditorProps) {
  const store = useVocabStore()
  const [cues, setCues] = useState(initial?.cues ?? '')
  const [notes, setNotes] = useState(initial?.notes ?? '')
  const [summary, setSummary] = useState(initial?.summary ?? '')

  const handleSave = () => {
    store.saveCornellNote(wordId, { cues, notes, summary })
    onSave()
  }

  return (
    <Card className="space-y-4">
      <p className="label-caps">康奈尔笔记</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">线索 / 记忆点</label>
          <textarea
            value={cues}
            onChange={(e) => setCues(e.target.value)}
            placeholder="例如：同根词、联想图像..."
            className="w-full h-24 p-3 rounded-xl border border-border dark:border-border-dark bg-transparent focus:outline-none focus:border-accent resize-none"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">笔记</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="例句、用法、个人理解..."
            className="w-full h-24 p-3 rounded-xl border border-border dark:border-border-dark bg-transparent focus:outline-none focus:border-accent resize-none"
          />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">总结</label>
        <input
          type="text"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="用一句话总结这个词"
          className="w-full px-4 py-2 rounded-xl border border-border dark:border-border-dark bg-transparent focus:outline-none focus:border-accent"
        />
      </div>
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onSave}>取消</Button>
        <Button onClick={handleSave}>保存笔记</Button>
      </div>
    </Card>
  )
}
