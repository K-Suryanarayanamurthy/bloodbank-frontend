import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '',
    password: '', confirm_password: '',
    city: '', state: '', blood_group: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const getPasswordStrength = (p) => {
    if (p.length === 0) return { label: '', color: '' }
    if (p.length < 6) return { label: 'Too Short', color: 'bg-red-400' }
    const hasLetter = /[A-Za-z]/.test(p)
    const hasNumber = /[0-9]/.test(p)
    const hasSpecial = /[^A-Za-z0-9]/.test(p)
    if (hasLetter && hasNumber && hasSpecial) return { label: 'Strong', color: 'bg-green-500' }
    if (hasLetter && hasNumber) return { label: 'Medium', color: 'bg-yellow-400' }
    return { label: 'Weak', color: 'bg-red-400' }
  }

  const strength = getPasswordStrength(form.password)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async () => {
    setError('')
    if (!form.full_name || !form.email || !form.password || !form.blood_group) {
      return setError('Please fill in all required fields')
    }
    if (form.password !== form.confirm_password) {
      return setError('Passwords do not match')
    }
    if (strength.label === 'Too Short' || strength.label === 'Weak') {
      return setError('Password must contain letters, numbers and special characters')
    }
    setLoading(true)
    try {
      await API.post('/api/auth/register', {
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        city: form.city,
        state: form.state,
        blood_group: form.blood_group,
      })
      navigate('/login')
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-lg p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🩸</div>
          <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">Join BloodBank and save lives</p>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="flex flex-col gap-4">

          <input
            name="full_name" placeholder="Full Name *" value={form.full_name}
            onChange={handle}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
          />

          <input
            name="email" type="email" placeholder="Email *" value={form.email}
            onChange={handle}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
          />

          <input
            name="phone" placeholder="Phone Number" value={form.phone}
            onChange={handle}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="city" placeholder="City" value={form.city}
              onChange={handle}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
            <input
              name="state" placeholder="State" value={form.state}
              onChange={handle}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
          </div>

          {/* Blood Group */}
          <div>
            <p className="text-sm text-gray-500 mb-2">Blood Group *</p>
            <div className="grid grid-cols-4 gap-2">
              {BLOOD_GROUPS.map(bg => (
                <button
                  key={bg}
                  onClick={() => setForm({ ...form, blood_group: bg })}
                  className={`py-2 rounded-xl text-sm font-bold border transition ${
                    form.blood_group === bg
                      ? 'bg-red-700 text-white border-red-700'
                      : 'border-gray-200 text-gray-600 hover:border-red-400'
                  }`}
                >
                  {bg}
                </button>
              ))}
            </div>
          </div>

          {/* Password */}
          <div>
            <input
              name="password" type="password" placeholder="Password *" value={form.password}
              onChange={handle}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 w-full"
            />
            {form.password && (
              <div className="mt-2 flex items-center gap-2">
                <div className={`h-1.5 rounded-full w-24 ${strength.color}`}></div>
                <span className="text-xs text-gray-500">{strength.label}</span>
              </div>
            )}
          </div>

          <input
            name="confirm_password" type="password" placeholder="Confirm Password *"
            value={form.confirm_password} onChange={handle}
            className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
          />

          <button
            onClick={submit} disabled={loading}
            className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-red-700 font-semibold hover:underline">Login</Link>
        </p>

      </div>
    </div>
  )
}