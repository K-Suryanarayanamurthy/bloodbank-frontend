import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

const submit = async () => {
  setError('')
  if (!form.email || !form.password) return setError('Please fill in all fields')
  setLoading(true)
  try {
    const res = await API.post('/api/auth/login', {
      email: form.email.trim().toLowerCase(),
      password: form.password,
    })
    localStorage.setItem('access_token', res.data.access_token)
    localStorage.setItem('refresh_token', res.data.refresh_token)
    navigate('/dashboard')
  } catch (err) {
    setError(err.response?.data?.detail || 'Invalid email or password')
  } finally {
    setLoading(false)
  }
}

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') submit()
  }

  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-md p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🩸</div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm mt-1">Login to your BloodBank account</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-4">

          <input
            name="email" type="email" placeholder="Email"
            value={form.email} onChange={handle} onKeyDown={handleKeyDown}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
          />

          <div className="relative">
            <input
              name="password" type={showPassword ? 'text' : 'password'}
              placeholder="Password" value={form.password}
              onChange={handle} onKeyDown={handleKeyDown}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 w-full pr-12"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-gray-400 text-sm hover:text-gray-600"
            >
              {showPassword ? '🙈' : '👁️'}
            </button>
          </div>

          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-red-700 hover:underline">
              Forgot Password?
            </Link>
          </div>

          <button
            onClick={submit} disabled={loading}
            className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-red-700 font-semibold hover:underline">Register</Link>
        </p>

      </div>
    </div>
  )
}