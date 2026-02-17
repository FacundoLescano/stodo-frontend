import { Languages } from 'lucide-react'
import { useLang } from '../context/LangContext'
import './LangToggle.css'

export default function LangToggle({ inSidebar }) {
  const { lang, toggleLang } = useLang()

  if (inSidebar) {
    return (
      <button className="lang-toggle sidebar-link" onClick={toggleLang}>
        <Languages size={20} />
        <span>{lang === 'es' ? 'English' : 'Español'}</span>
      </button>
    )
  }

  return (
    <button className="lang-toggle-compact" onClick={toggleLang} title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}>
      <Languages size={18} />
      <span>{lang === 'es' ? 'EN' : 'ES'}</span>
    </button>
  )
}
