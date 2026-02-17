import { Star, Trash2, ArrowRight } from 'lucide-react'
import { useLang } from '../context/LangContext'
import './FavoritesList.css'

export default function FavoritesList({ favorites, onRemove, onSelect }) {
  const { t } = useLang()

  return (
    <div className="favorites">
      <div className="favorites-header">
        <Star size={20} className="favorites-icon" />
        <h2>{t('favoritesTitle')}</h2>
      </div>

      {favorites.length === 0 ? (
        <p className="favorites-empty">{t('favoritesEmpty')}</p>
      ) : (
        <div className="favorites-grid">
          {favorites.map((fav) => (
            <div key={fav.id} className="favorite-card">
              <div className="favorite-card-top">
                <Star size={16} className="favorite-star" fill="currentColor" />
                <h3 className="favorite-title">{fav.prompt}</h3>
              </div>
              <p className="favorite-date">
                {new Date(fav.created_at).toLocaleDateString()}
              </p>
              <div className="favorite-actions">
                <button
                  className="favorite-btn favorite-btn-open"
                  onClick={() => onSelect(fav)}
                  title={t('showMore')}
                >
                  <ArrowRight size={15} />
                </button>
                <button
                  className="favorite-btn favorite-btn-remove"
                  onClick={() => onRemove(fav.id)}
                  title={t('removeFavorite')}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
