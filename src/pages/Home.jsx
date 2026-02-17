import { useState, useEffect } from 'react'
import { BookOpen } from 'lucide-react'
import api from '../api/axios'
import { useLang } from '../context/LangContext'
import TopicForm from '../components/TopicForm'
import TopicList from '../components/TopicList'
import FavoritesList from '../components/FavoritesList'
import './Home.css'

export default function Home() {
  const [topic, setTopic] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [favorites, setFavorites] = useState([])
  const { t } = useLang()

  useEffect(() => {
    fetchFavorites()
  }, [])

  const fetchFavorites = async () => {
    try {
      const res = await api.get('/api/topics/favorites/')
      setFavorites(res.data.results || res.data)
    } catch {
      // silently fail
    }
  }

  const handleGenerate = async (prompt) => {
    setLoading(true)
    setError('')
    try {
      const res = await api.post('/api/topics/generate/', { prompt })
      setTopic(res.data)
    } catch (err) {
      setError(err.response?.data?.error || t('generateError'))
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveFavorite = async (id) => {
    try {
      await api.post(`/api/topics/${id}/favorite/`)
      setFavorites(prev => prev.filter(f => f.id !== id))
    } catch {
      // silently fail
    }
  }

  const handleSelectFavorite = (fav) => {
    setTopic({ prompt: fav.prompt, parts: fav.parts || [] })
  }

  return (
    <div className="home">
      <div className="home-hero">
        <BookOpen size={48} className="home-icon" />
        <h1 className="home-title">{t('homeTitle')}</h1>
        <p className="home-subtitle">{t('homeSubtitle')}</p>
      </div>

      <TopicForm onSubmit={handleGenerate} loading={loading} />

      {error && <p className="home-error">{error}</p>}

      <TopicList topic={topic} />

      <FavoritesList
        favorites={favorites}
        onRemove={handleRemoveFavorite}
        onSelect={handleSelectFavorite}
      />
    </div>
  )
}
