import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Step 1 — Send OTP
  const sendOTP = async () => {
    setError('')
    if (!email) return setError('Please enter your email')
    setLoading(true)
    try {
      await API.post('/api/auth/send-otp', { email })
      setSuccess('OTP sent to your email!')
      setStep(2)
    } catch (err) {
      setError(err.response?.data?.detail || 'Email not found')
    } finally {
      setLoading(false)
    }
  }

  // Step 2 — Verify OTP
  const verifyOTP = async () => {
    setError('')
    if (!otp) return setError('Please enter the OTP')
    setLoading(true)
    try {
      await API.post('/api/auth/verify-otp', { email, otp_code: otp })
      setSuccess('OTP verified!')
      setStep(3)
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  // Step 3 — Reset Password
  const resetPassword = async () => {
    setError('')
    if (!newPassword || !confirmPassword) return setError('Please fill in all fields')
    if (newPassword !== confirmPassword) return setError('Passwords do not match')
    setLoading(true)
    try {
      await API.post('/api/auth/reset-password', {
        email,
        otp_code: otp,
        new_password: newPassword,
      })
      setSuccess('Password reset successfully!')
      setTimeout(() => navigate('/login'), 2000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Reset failed')
    } finally {
      setLoading(false)
    }
  }

  const steps = ['Enter Email', 'Verify OTP', 'New Password']

  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-md p-8">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🔐</div>
          <h1 className="text-2xl font-bold text-gray-800">Forgot Password</h1>
          <p className="text-gray-500 text-sm mt-1">Reset your BloodBank password</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  step > i + 1
                    ? 'bg-green-500 text-white'
                    : step === i + 1
                    ? 'bg-red-700 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span className="text-xs text-gray-400 mt-1 text-center">{s}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 mb-4 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Error / Success */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-4 text-sm">
            {success}
          </div>
        )}

        {/* Step 1 — Email */}
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-500">
              Enter your registered email address and we'll send you an OTP to reset your password.
            </p>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendOTP()}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
            <button
              onClick={sendOTP} disabled={loading}
              className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
            >
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </div>
        )}

        {/* Step 2 — OTP */}
        {step === 2 && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-500">
              Enter the 6-digit OTP sent to <strong>{email}</strong>. It expires in 10 minutes.
            </p>
            <input
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={e => setOtp(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && verifyOTP()}
              maxLength={6}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 tracking-widest text-center text-xl font-bold"
            />
            <button
              onClick={verifyOTP} disabled={loading}
              className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
            >
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <button
              onClick={() => { setStep(1); setError(''); setSuccess('') }}
              className="text-sm text-gray-400 hover:text-gray-600 text-center"
            >
              ← Change email
            </button>
          </div>
        )}

        {/* Step 3 — New Password */}
        {step === 3 && (
          <div className="flex flex-col gap-4">
            <p className="text-sm text-gray-500">
              Enter your new password below.
            </p>
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && resetPassword()}
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
            <button
              onClick={resetPassword} disabled={loading}
              className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </div>
        )}

        <p className="text-center text-sm text-gray-400 mt-6">
          Remember your password?{' '}
          <Link to="/login" className="text-red-700 font-semibold hover:underline">Login</Link>
        </p>

      </div>
    </div>
  )
}