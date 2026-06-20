import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function EditProfile() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    full_name: '', phone: '', city: '',
    state: '', bio: '', blood_group: '',
    is_available_to_donate: true,
  })
  const [passwordForm, setPasswordForm] = useState({
    current_password: '', new_password: '', confirm_password: ''
  })
  const [loading, setLoading] = useState(false)
  const [pwLoading, setPwLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [pwError, setPwError] = useState('')
  const [pwSuccess, setPwSuccess] = useState('')
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  useEffect(() => {
    API.get('/api/auth/profile').then(res => {
      const u = res.data
      setForm({
        full_name: u.full_name || '',
        phone: u.phone || '',
        city: u.city || '',
        state: u.state || '',
        bio: u.bio || '',
        blood_group: u.blood_group || '',
        is_available_to_donate: u.is_available_to_donate,
      })
    })
  }, [])

  const saveProfile = async () => {
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      await API.put('/api/auth/profile/update', form)
      setSuccess('Profile updated successfully!')
    } catch (err) {
      setError(err.response?.data?.detail || 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  const changePassword = async () => {
    setPwError('')
    setPwSuccess('')
    if (!passwordForm.current_password || !passwordForm.new_password) {
      return setPwError('Please fill in all fields')
    }
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      return setPwError('New passwords do not match')
    }
    setPwLoading(true)
    try {
      await API.post('/api/auth/change-password', {
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password,
      })
      setPwSuccess('Password changed successfully!')
      setPasswordForm({ current_password: '', new_password: '', confirm_password: '' })
    } catch (err) {
      setPwError(err.response?.data?.detail || 'Failed to change password')
    } finally {
      setPwLoading(false)
    }
  }

  const deleteAccount = async () => {
    try {
      await API.delete('/api/auth/delete')
      localStorage.removeItem('access_token')
      localStorage.removeItem('refresh_token')
      navigate('/')
    } catch (err) {
      setError('Failed to delete account')
    }
  }

  const tabs = ['profile', 'password', 'danger']

  return (
    <div className="min-h-screen bg-red-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Profile ✏️</h1>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['Profile', 'Password', 'Danger Zone'].map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tabs[i])}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${
                activeTab === tabs[i]
                  ? tab === 'Danger Zone'
                    ? 'bg-red-700 text-white'
                    : 'bg-red-700 text-white'
                  : 'bg-white text-gray-600 hover:bg-red-50 border border-gray-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Personal Information</h2>

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-4 text-sm">
                {success}
              </div>
            )}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
                {error}
              </div>
            )}

            <div className="flex flex-col gap-4">
              <input
                placeholder="Full Name"
                value={form.full_name}
                onChange={e => setForm({ ...form, full_name: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <input
                placeholder="Phone Number"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="City"
                  value={form.city}
                  onChange={e => setForm({ ...form, city: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
                />
                <input
                  placeholder="State"
                  value={form.state}
                  onChange={e => setForm({ ...form, state: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
                />
              </div>
              <textarea
                placeholder="Bio (optional)"
                value={form.bio}
                onChange={e => setForm({ ...form, bio: e.target.value })}
                rows={3}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 resize-none"
              />

              {/* Blood Group */}
              <div>
                <p className="text-sm text-gray-500 mb-2">Blood Group</p>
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

              {/* Availability Toggle */}
              <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-gray-700">Available to Donate</p>
                  <p className="text-xs text-gray-400">Turn off if you are unavailable temporarily</p>
                </div>
                <button
                  onClick={() => setForm({ ...form, is_available_to_donate: !form.is_available_to_donate })}
                  className={`w-12 h-6 rounded-full transition-colors relative ${
                    form.is_available_to_donate ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform shadow ${
                    form.is_available_to_donate ? 'translate-x-6' : 'translate-x-0.5'
                  }`} />
                </button>
              </div>

              <button
                onClick={saveProfile} disabled={loading}
                className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {/* Password Tab */}
        {activeTab === 'password' && (
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-lg font-bold text-gray-800 mb-6">Change Password</h2>

            {pwSuccess && (
              <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl px-4 py-3 mb-4 text-sm">
                {pwSuccess}
              </div>
            )}
            {pwError && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-4 text-sm">
                {pwError}
              </div>
            )}

            <div className="flex flex-col gap-4">
              <input
                type="password" placeholder="Current Password"
                value={passwordForm.current_password}
                onChange={e => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <input
                type="password" placeholder="New Password"
                value={passwordForm.new_password}
                onChange={e => setPasswordForm({ ...passwordForm, new_password: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <input
                type="password" placeholder="Confirm New Password"
                value={passwordForm.confirm_password}
                onChange={e => setPasswordForm({ ...passwordForm, confirm_password: e.target.value })}
                className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
              />
              <button
                onClick={changePassword} disabled={pwLoading}
                className="bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
              >
                {pwLoading ? 'Changing...' : 'Change Password'}
              </button>
            </div>
          </div>
        )}

        {/* Danger Zone Tab */}
        {activeTab === 'danger' && (
          <div className="bg-white rounded-3xl shadow p-8">
            <h2 className="text-lg font-bold text-red-700 mb-2">⚠️ Danger Zone</h2>
            <p className="text-gray-500 text-sm mb-6">
              Once you delete your account all your data will be permanently removed. This cannot be undone.
            </p>
            <button
              onClick={() => setShowDeleteModal(true)}
              className="bg-red-700 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition"
            >
              Delete My Account
            </button>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 text-center">
              <div className="text-5xl mb-4">⚠️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Delete Account?</h3>
              <p className="text-gray-500 text-sm mb-6">
                This will permanently delete your account and all your data. This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 border border-gray-200 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={deleteAccount}
                  className="flex-1 bg-red-700 text-white py-3 rounded-xl text-sm font-bold hover:bg-red-800"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}