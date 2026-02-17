import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useLang } from '../context/LangContext'
import './TopicCard.css'

export default function TopicCard({ title, content }) {
  const [expanded, setExpanded] = useState(false)
  const { t } = useLang()
  const isLong = content && content.length > 100

  return (
    <div className="topic-card">
      <h3 className="topic-card-title">{title}</h3>
      <p className="topic-card-content">
        {expanded || !isLong ? content : `${content.slice(0, 100)}...`}
      </p>
      {isLong && (
        <button className="topic-card-toggle" onClick={() => setExpanded(!expanded)}>
          {expanded ? (
            <>{t('showLess')} <ChevronUp size={16} /></>
          ) : (
            <>{t('showMore')} <ChevronDown size={16} /></>
          )}
        </button>
      )}
    </div>
  )
}
