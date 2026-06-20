import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

export default function Dashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    API.get('/api/auth/profile')
      .then(res => setUser(res.data))
      .catch(() => navigate('/login'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="text-red-700 text-lg font-semibold animate-pulse">Loading...</div>
    </div>
  )

  return (
    <div className="min-h-screen bg-red-50 px-3 sm:px-4 py-6">
      <div className="max-w-4xl mx-auto">

        {/* Health Declaration Warning Banner */}
        {!user?.is_health_eligible && (
          <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-4 mb-5 flex items-start gap-3">
            <div className="text-2xl">⚠️</div>
            <div className="flex-1">
              <h3 className="font-bold text-yellow-800 mb-1 text-sm sm:text-base">Complete Your Health Declaration</h3>
              <p className="text-yellow-700 text-xs sm:text-sm mb-3">
                You haven't submitted a health declaration yet. Without it you won't appear as a donor in search results.
              </p>
              <Link
                to="/health-declaration"
                className="bg-yellow-500 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold hover:bg-yellow-600 transition inline-block"
              >
                Complete Health Check →
              </Link>
            </div>
          </div>
        )}

        {/* Welcome Card */}
        <div className="bg-red-700 text-white rounded-3xl p-5 sm:p-8 mb-5 shadow-lg">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-extrabold mb-1 truncate">
                Hello, {user?.full_name} 👋
              </h1>
              <p className="text-red-100 text-xs sm:text-sm">Welcome to your BloodBank dashboard</p>
            </div>
            <div className="bg-white text-red-700 rounded-2xl px-4 py-3 text-center shadow shrink-0">
              <div className="text-2xl sm:text-3xl font-extrabold">{user?.blood_group || '—'}</div>
              <div className="text-xs font-semibold mt-1">Blood Group</div>
            </div>
          </div>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[
            {
              label: 'Availability',
              value: user?.is_available_to_donate ? 'Available ✅' : 'Unavailable',
              color: user?.is_available_to_donate ? 'text-green-600' : 'text-gray-400'
            },
            {
              label: 'Health Status',
              value: user?.is_health_eligible ? 'Eligible ✅' : 'Not Eligible ❌',
              color: user?.is_health_eligible ? 'text-green-600' : 'text-red-500'
            },
            {
              label: 'City',
              value: user?.city || 'Not set',
              color: 'text-gray-700'
            },
            {
              label: 'Member Since',
              value: new Date(user?.created_at).getFullYear(),
              color: 'text-gray-700'
            },
          ].map(card => (
            <div key={card.label} className="bg-white rounded-2xl p-3 sm:p-4 shadow text-center">
              <div className={`text-sm sm:text-lg font-bold ${card.color}`}>{card.value}</div>
              <div className="text-xs text-gray-400 mt-1">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <h2 className="text-base sm:text-lg font-bold text-gray-700 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { icon: '🔍', label: 'Find Donors', to: '/search' },
            { icon: '💬', label: 'Chat', to: '/chat' },
            { icon: '🏥', label: 'Health Check', to: '/health-declaration' },
            { icon: '✏️', label: 'Edit Profile', to: '/edit-profile' },
          ].map(action => (
            <Link
              key={action.label} to={action.to}
              className="bg-white rounded-2xl p-4 sm:p-6 shadow text-center hover:shadow-md hover:border-red-200 border border-transparent transition"
            >
              <div className="text-2xl sm:text-3xl mb-2">{action.icon}</div>
              <div className="text-xs sm:text-sm font-semibold text-gray-700">{action.label}</div>
            </Link>
          ))}
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-3xl shadow p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-gray-800">Your Profile</h2>
            <Link to="/edit-profile" className="text-sm text-red-700 font-semibold hover:underline">
              Edit →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            {[
              { label: 'Full Name', value: user?.full_name },
              { label: 'Email', value: user?.email },
              { label: 'Phone', value: user?.phone || 'Not set' },
              { label: 'City', value: user?.city || 'Not set' },
              { label: 'State', value: user?.state || 'Not set' },
              { label: 'Bio', value: user?.bio || 'Not set' },
            ].map(field => (
              <div key={field.label} className="bg-gray-50 rounded-xl p-3">
                <div className="text-gray-400 text-xs mb-0.5">{field.label}</div>
                <div className="text-gray-700 font-medium text-sm truncate">{field.value}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}