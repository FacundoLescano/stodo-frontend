import { User, Mail } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import './Profile.css'

export default function Profile() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div className="profile">
      <div className="profile-card">
        <div className="profile-avatar">
          <User size={48} />
        </div>
        <h1 className="profile-name">{user.name} {user.lastname}</h1>
        <p className="profile-username">@{user.username}</p>

        <div className="profile-info">
          <div className="profile-row">
            <Mail size={18} />
            <span>{user.email}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
