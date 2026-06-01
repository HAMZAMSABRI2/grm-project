import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { login } from '../services/authService'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', motDePasse: '' })
  const [loading, setLoading] = useState(false)
  const { login: authLogin } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await login(form)
      const { token, ...userData } = res.data.data
      authLogin(userData, token)
      toast.success(`Bienvenue, ${userData.nom || userData.email}`)
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Email ou mot de passe incorrect')
    } finally {
      setLoading(false)
    }
  }

  const quickFill = (email) => setForm({ email, motDePasse: 'password123' })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl text-white text-3xl mb-4 shadow-lg">🏛️</div>
          <h1 className="text-3xl font-bold text-gray-900">GRM</h1>
          <p className="text-gray-500 mt-1">Gestion des Ressources Matérielles</p>
        </div>

        <div className="card shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Adresse email</label>
              <input className="input" type="email" placeholder="vous@faculte.ma"
                value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div>
              <label className="label">Mot de passe</label>
              <input className="input" type="password" placeholder="••••••••"
                value={form.motDePasse} onChange={e => setForm({...form, motDePasse: e.target.value})} required />
            </div>
            <button className="btn-primary w-full py-2.5" disabled={loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-gray-400 mb-3 text-center">Connexions rapides (démo)</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '👤 Responsable', email: 'responsable@faculte.ma' },
                { label: '👨‍🏫 Enseignant', email: 'enseignant@faculte.ma' },
                { label: '🏢 Chef Dept.', email: 'chef@faculte.ma' },
                { label: '🔧 Technicien', email: 'technicien@faculte.ma' },
              ].map(u => (
                <button key={u.email} type="button"
                  onClick={() => quickFill(u.email)}
                  className="text-xs px-3 py-2 rounded-lg bg-gray-50 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors border border-gray-200">
                  {u.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}