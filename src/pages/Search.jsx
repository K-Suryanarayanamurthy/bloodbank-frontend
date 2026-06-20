import { useState } from 'react'
import API from '../api'

import { useNavigate } from 'react-router-dom'


const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

export default function Search() {
  const [bloodGroup, setBloodGroup] = useState('')
  const [city, setCity] = useState('')
  const [donors, setDonors] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const [chatUser, setChatUser] = useState(null)

  const search = async () => {
    setLoading(true)
    setSearched(true)
    try {
      const params = {}
      if (bloodGroup) params.blood_group = bloodGroup
      if (city) params.city = city
      const res = await API.get('/api/donors/search', { params })
      setDonors(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-red-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-2xl font-bold text-gray-800 mb-2">Find Blood Donors 🔍</h1>
        <p className="text-gray-500 text-sm mb-6">Search for health-verified and available donors near you</p>

        {/* Search Box */}
        <div className="bg-white rounded-3xl shadow p-6 mb-8">

          {/* Blood Group Filter */}
          <p className="text-sm font-semibold text-gray-600 mb-3">Select Blood Group</p>
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setBloodGroup('')}
              className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                bloodGroup === '' ? 'bg-red-700 text-white border-red-700' : 'border-gray-200 text-gray-600 hover:border-red-400'
              }`}
            >
              All
            </button>
            {BLOOD_GROUPS.map(bg => (
              <button
                key={bg}
                onClick={() => setBloodGroup(bg)}
                className={`px-4 py-2 rounded-full text-sm font-bold border transition ${
                  bloodGroup === bg ? 'bg-red-700 text-white border-red-700' : 'border-gray-200 text-gray-600 hover:border-red-400'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>

          {/* City Search */}
          <div className="flex gap-3">
            <input
              placeholder="Search by city (optional)"
              value={city} onChange={e => setCity(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && search()}
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400"
            />
            <button
              onClick={search}
              className="bg-red-700 text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition"
            >
              Search
            </button>
          </div>
        </div>

        {/* Results */}
        {loading && (
          <div className="text-center text-red-700 font-semibold animate-pulse py-12">
            Searching donors...
          </div>
        )}

        {!loading && searched && donors.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-5xl mb-4">🩸</div>
            <p className="text-lg font-semibold">No donors found</p>
            <p className="text-sm mt-1">Try a different blood group or city</p>
          </div>
        )}

        {!loading && donors.length > 0 && (
          <div className="grid md:grid-cols-2 gap-4">
            {donors.map(donor => (
              <div key={donor.id} className="bg-white rounded-2xl shadow p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg">{donor.full_name}</h3>
                    <p className="text-gray-500 text-sm">{donor.city}{donor.state ? `, ${donor.state}` : ''}</p>
                  </div>
                  <div className="bg-red-700 text-white rounded-xl px-3 py-2 text-center">
                    <div className="text-xl font-extrabold">{donor.blood_group}</div>
                  </div>
                </div>

                {donor.bio && (
                  <p className="text-gray-500 text-sm mb-4">{donor.bio}</p>
                )}

                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                    ✅ Health Verified
                  </span>
                  <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
                    Available
                  </span>
                </div>

                {/* Contact */}
                {donor.phone && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <span>📞</span>
                    <span className="font-medium">{donor.phone}</span>
                  </div>
                )}

                <button
                  onClick={() => setChatUser(donor)}
                  className="w-full bg-red-50 text-red-700 border border-red-200 py-2 rounded-xl text-sm font-bold hover:bg-red-100 transition"
                >
                  💬 Send Message
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Quick Chat Modal */}
        {chatUser && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-800">Message {chatUser.full_name}</h3>
                <button onClick={() => setChatUser(null)} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Go to the Chat page to start a real-time conversation with {chatUser.full_name}.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setChatUser(null)}
                  className="flex-1 border border-gray-200 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <a
                  href={`/chat?user=${chatUser.id}&name=${chatUser.full_name}`}
                  className="flex-1 bg-red-700 text-white py-2 rounded-xl text-sm font-bold text-center hover:bg-red-800"
                >
                  Go to Chat
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}