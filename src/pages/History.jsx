import { useState, useEffect } from 'react'
import { History as HistoryIcon, ChevronDown, ChevronUp, Star } from 'lucide-react'
import api from '../api/axios'
import { useLang } from '../context/LangContext'
import TopicCard from '../components/TopicCard'
import './History.css'

export default function History() {
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedId, setExpandedId] = useState(null)
  const { t } = useLang()

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const res = await api.get('/api/topics/history/')
      const data = res.data.results || res.data
      setTopics(data)
    } catch {
      setError(t('historyError'))
    } finally {
      setLoading(false)
    }
  }

  const toggleExpand = (id) => {
    setExpandedId(prev => prev === id ? null : id)
  }

  const toggleFavorite = async (e, id) => {
    e.stopPropagation()
    try {
      const res = await api.post(`/api/topics/${id}/favorite/`)
      setTopics(prev =>
        prev.map(topic =>
          topic.id === id ? { ...topic, is_favorite: res.data.is_favorite } : topic
        )
      )
    } catch {
      // silently fail
    }
  }

  if (loading) {
    return <div className="history"><p className="history-loading">{t('historyLoading')}</p></div>
  }

  return (
    <div className="history">
      <div className="history-header">
        <HistoryIcon size={28} className="history-icon" />
        <h1>{t('historyTitle')}</h1>
      </div>

      {error && <p className="history-error">{error}</p>}

      {topics.length === 0 ? (
        <p className="history-empty">{t('historyEmpty')}</p>
      ) : (
        <div className="history-list">
          {topics.map((topic) => (
            <div key={topic.id} className="history-item">
              <button className="history-item-header" onClick={() => toggleExpand(topic.id)}>
                <div className="history-item-info">
                  <h3 className="history-item-title">{topic.prompt}</h3>
                  <span className="history-item-date">
                    {new Date(topic.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="history-item-actions">
                  <span
                    className={`history-favorite-btn ${topic.is_favorite ? 'active' : ''}`}
                    onClick={(e) => toggleFavorite(e, topic.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <Star size={18} fill={topic.is_favorite ? 'currentColor' : 'none'} />
                  </span>
                  {expandedId === topic.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>

              {expandedId === topic.id && topic.parts && (
                <div className="history-item-parts">
                  {topic.parts.map((part, i) => (
                    <TopicCard key={i} title={part.title} content={part.content} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
