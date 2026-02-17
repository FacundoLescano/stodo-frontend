import { NavLink, useNavigate } from 'react-router-dom'
import { Home, History, User, LogOut, Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LangContext'
import ThemeToggle from './ThemeToggle'
import LangToggle from './LangToggle'
import './Sidebar.css'

export default function Sidebar({ isOpen, onToggle }) {
  const { logout } = useAuth()
  const { t } = useLang()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
      <button className="sidebar-toggle" onClick={onToggle}>
        {isOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onToggle} />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">Stodo</h2>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" className="sidebar-link" onClick={onToggle}>
            <Home size={20} />
            <span>{t('home')}</span>
          </NavLink>
          <NavLink to="/history" className="sidebar-link" onClick={onToggle}>
            <History size={20} />
            <span>{t('history')}</span>
          </NavLink>
          <NavLink to="/profile" className="sidebar-link" onClick={onToggle}>
            <User size={20} />
            <span>{t('profile')}</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <ThemeToggle />
          <LangToggle inSidebar />
          <button className="sidebar-link logout-btn" onClick={handleLogout}>
            <LogOut size={20} />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>
    </>
  )
}
