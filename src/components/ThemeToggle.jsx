import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LangContext'
import './ThemeToggle.css'

export default function ThemeToggle({ compact }) {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()

  if (compact) {
    return (
      <button className="theme-toggle-compact" onClick={toggleTheme} title={theme === 'dark' ? t('lightMode') : t('darkMode')}>
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    )
  }

  return (
    <button className="theme-toggle sidebar-link" onClick={toggleTheme}>
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      <span>{theme === 'dark' ? t('lightMode') : t('darkMode')}</span>
    </button>
  )
}
