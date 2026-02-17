import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import './Register.css'

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [lastname, setLastname] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const { t } = useLang()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!username || !email || !name || !lastname || !password || !password2) return
    if (password !== password2) {
      setError(t('passwordsNoMatch'))
      return
    }
    setLoading(true)
    setError('')
    try {
      await register({ username, email, name, lastname, password, password2 })
      navigate('/login')
    } catch (err) {
      const data = err.response?.data
      if (data && typeof data === 'object') {
        const messages = Object.values(data).flat()
        setError(messages.join(' '))
      } else {
        setError(t('registerFailed'))
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-header">
          <UserPlus size={32} className="auth-icon" />
          <h1>{t('createAccount')}</h1>
          <p>{t('registerSubtitle')}</p>
        </div>

        {error && <p className="auth-error">{error}</p>}

        <div className="auth-field">
          <label htmlFor="username">{t('username')}</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={t('usernamePlaceholder')}
            autoComplete="username"
          />
        </div>

        <div className="auth-field">
          <label htmlFor="email">{t('email')}</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            autoComplete="email"
          />
        </div>

        <div className="auth-row">
          <div className="auth-field">
            <label htmlFor="name">{t('name')}</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('namePlaceholder')}
              autoComplete="given-name"
            />
          </div>
          <div className="auth-field">
            <label htmlFor="lastname">{t('lastname')}</label>
            <input
              id="lastname"
              type="text"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
              placeholder={t('lastnamePlaceholder')}
              autoComplete="family-name"
            />
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="password">{t('password')}</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('createPassword')}
            autoComplete="new-password"
          />
        </div>

        <div className="auth-field">
          <label htmlFor="password2">{t('confirmPassword')}</label>
          <input
            id="password2"
            type="password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            placeholder={t('confirmPasswordPlaceholder')}
            autoComplete="new-password"
          />
        </div>

        <button type="submit" className="auth-submit" disabled={loading}>
          {loading ? t('creatingAccount') : t('signUpBtn')}
        </button>

        <p className="auth-footer">
          {t('hasAccount')} <Link to="/login">{t('signInLink')}</Link>
        </p>
      </form>
    </div>
  )
}
