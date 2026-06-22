import { Button } from '../components/ui/Button'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="text-center py-20 space-y-6">
      <h1 className="font-serif text-6xl font-bold">404</h1>
      <p className="text-ink-muted">页面未找到</p>
      <Link to="/">
        <Button>返回首页</Button>
      </Link>
    </div>
  )
}
