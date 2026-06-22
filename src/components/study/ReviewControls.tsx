import { Button } from '../ui/Button'
import { Check, X, Edit3 } from 'lucide-react'

interface ReviewControlsProps {
  onCorrect: () => void
  onIncorrect: () => void
  onNote: () => void
}

export function ReviewControls({ onCorrect, onIncorrect, onNote }: ReviewControlsProps) {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Button variant="danger" onClick={onIncorrect} className="w-full">
        <X size={18} /> 不认识
      </Button>
      <Button variant="secondary" onClick={onNote} className="w-full">
        <Edit3 size={18} /> 笔记
      </Button>
      <Button variant="primary" onClick={onCorrect} className="w-full">
        <Check size={18} /> 认识
      </Button>
    </div>
  )
}
