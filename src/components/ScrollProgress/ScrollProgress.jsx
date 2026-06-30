import { useScrollProgress } from '../../hooks/useScrollProgress'
import './ScrollProgress.css'

export default function ScrollProgress() {
  const progress = useScrollProgress()
  return <div className="scroll-progress" style={{ width: `${progress}%` }} />
}
