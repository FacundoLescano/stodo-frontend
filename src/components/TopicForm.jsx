import { useState } from 'react'
import { Send, Loader } from 'lucide-react'
import { useLang } from '../context/LangContext'
import './TopicForm.css'

export default function TopicForm({ onSubmit, loading }) {
  const [topic, setTopic] = useState('')
  const { t } = useLang()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!topic.trim() || loading) return
    onSubmit(topic.trim())
  }

  return (
    <form className="topic-form" onSubmit={handleSubmit}>
      <div className="topic-input-wrapper">
        <input
          type="text"
          className="topic-input"
          placeholder={t('topicPlaceholder')}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
        />
        <button type="submit" className="topic-submit" disabled={loading || !topic.trim()}>
          {loading ? <Loader size={20} className="spinner" /> : <Send size={20} />}
        </button>
      </div>
    </form>
  )
}
