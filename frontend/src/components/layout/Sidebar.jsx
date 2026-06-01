import { NavLink } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const navItems = {
  RESPONSABLE: [
    { to: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { to: '/appels-offre', icon: '📋', label: "Appels d'offre" },
    { to: '/ressources', icon: '💻', label: 'Ressources' },
    { to: '/affectations', icon: '🔗', label: 'Affectations' },
    { to: '/fournisseurs', icon: '🏢', label: 'Fournisseurs' },
    { to: '/maintenance', icon: '🔧', label: 'Maintenance' },
    { to: '/besoins', icon: '📝', label: 'Besoins' },
  ],
  CHEF_DEPARTEMENT: [
    { to: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { to: '/besoins', icon: '📝', label: 'Besoins' },
    { to: '/mes-ressources', icon: '💻', label: 'Mes ressources' },
    { to: '/maintenance/signaler', icon: '🔧', label: 'Signaler panne' },
  ],
  ENSEIGNANT: [
    { to: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { to: '/besoins/nouveau', icon: '📝', label: 'Soumettre besoin' },
    { to: '/mes-ressources', icon: '💻', label: 'Mes ressources' },
    { to: '/maintenance/signaler', icon: '🔧', label: 'Signaler panne' },
    { to: '/mes-pannes', icon: '⚠️', label: 'Mes pannes' },
  ],
  FOURNISSEUR: [
    { to: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { to: '/appels-offre', icon: '📋', label: "Appels d'offre" },
    { to: '/mes-offres', icon: '📨', label: 'Mes offres' },
  ],
  TECHNICIEN: [
    { to: '/dashboard', icon: '🏠', label: 'Tableau de bord' },
    { to: '/maintenance', icon: '🔧', label: 'Pannes' },
  ],
}

export default function Sidebar() {
  const { user, logout } = useAuth()
  const items = navItems[user?.role] || []

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col min-h-screen">
      <div className="px-6 py-5 border-b border-gray-100">
        <h1 className="text-xl font-bold text-blue-700">GRM</h1>
        <p className="text-xs text-gray-400 mt-0.5">Gestion Ressources</p>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {items.map(item => (
          <NavLink key={item.to} to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`
            }>
            <span className="text-base">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-gray-100">
        <div className="px-3 py-2 mb-2">
          <p className="text-sm font-medium text-gray-900">{user?.nom} {user?.prenom}</p>
          <p className="text-xs text-gray-400">{user?.role?.replace(/_/g, ' ')}</p>
        </div>
        <button onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
          <span>🚪</span> Déconnexion
        </button>
      </div>
    </aside>
  )
}