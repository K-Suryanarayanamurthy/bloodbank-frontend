import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api'

const CONDITIONS = [
  { key: 'has_hiv', label: 'HIV Positive', critical: true },
  { key: 'has_hepatitis', label: 'Hepatitis (B or C)', critical: true },
  { key: 'has_cancer', label: 'Cancer', critical: true },
  { key: 'has_heart_disease', label: 'Heart Disease', critical: true },
  { key: 'has_tuberculosis', label: 'Tuberculosis (TB)', critical: true },
  { key: 'is_pregnant', label: 'Currently Pregnant', critical: true },
  { key: 'has_diabetes', label: 'Diabetes', critical: false },
  { key: 'had_recent_surgery', label: 'Surgery in last 6 months', critical: false },
  { key: 'on_medication', label: 'Currently on Medication', critical: false },
  { key: 'had_recent_tattoo', label: 'Tattoo in last 6 months', critical: false },
  { key: 'had_fever_recently', label: 'Fever in last 2 weeks', critical: false },
  { key: 'had_alcohol_recently', label: 'Alcohol in last 24 hours', critical: false },
]

export default function HealthDeclaration() {
  const navigate = useNavigate()
  const [form, setForm] = useState(
    Object.fromEntries(CONDITIONS.map(c => [c.key, false]))
  )
  const [otherConditions, setOtherConditions] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const toggle = (key) => setForm(prev => ({ ...prev, [key]: !prev[key] }))

  const submit = async () => {
    setLoading(true)
    try {
      const res = await API.post('/api/donors/health-declaration', {
        ...form,
        other_conditions: otherConditions,
      })
      setResult(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (result) {
    return (
      <div className="min-h-screen bg-red-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-lg w-full max-w-md p-8 text-center">
          <div className="text-6xl mb-4">
            {result.eligible ? '✅' : '❌'}
          </div>
          <h2 className={`text-2xl font-extrabold mb-2 ${result.eligible ? 'text-green-600' : 'text-red-600'}`}>
            {result.eligible ? 'You Are Eligible!' : 'Not Eligible'}
          </h2>
          <p className="text-gray-500 text-sm mb-4">{result.message}</p>

          {!result.eligible && result.reasons?.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6 text-left">
              <p className="text-sm font-semibold text-red-700 mb-2">Reasons:</p>
              <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                {result.reasons.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}

          {result.eligible && (
            <p className="text-green-600 text-sm mb-6">
              You will now appear in donor search results. Thank you for saving lives! 🩸
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setResult(null)}
              className="flex-1 border border-gray-200 py-2 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Retake
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-red-700 text-white py-2 rounded-xl text-sm font-bold hover:bg-red-800"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-red-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">

        <div className="bg-white rounded-3xl shadow p-8">
          <div className="text-center mb-8">
            <div className="text-4xl mb-2">🏥</div>
            <h1 className="text-2xl font-bold text-gray-800">Health Declaration</h1>
            <p className="text-gray-500 text-sm mt-1">
              Please honestly declare your current health status before donating blood.
              This keeps recipients safe.
            </p>
          </div>

          {/* Critical Conditions */}
          <div className="mb-6">
            <h2 className="text-sm font-bold text-red-700 uppercase tracking-wide mb-3">
              🚨 Critical Conditions
            </h2>
            <p className="text-xs text-gray-400 mb-4">
              Any of these will permanently disqualify you from donating.
            </p>
            <div className="flex flex-col gap-3">
              {CONDITIONS.filter(c => c.critical).map(c => (
                <label key={c.key} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    onClick={() => toggle(c.key)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition ${
                      form[c.key] ? 'bg-red-700 border-red-700' : 'border-gray-300 group-hover:border-red-400'
                    }`}
                  >
                    {form[c.key] && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className="text-sm text-gray-700">{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Temporary Conditions */}
          <div className="mb-6">
            <h2 className="text-sm font-bold text-yellow-600 uppercase tracking-wide mb-3">
              ⚠️ Temporary Conditions
            </h2>
            <p className="text-xs text-gray-400 mb-4">
              These may temporarily affect your eligibility.
            </p>
            <div className="flex flex-col gap-3">
              {CONDITIONS.filter(c => !c.critical).map(c => (
                <label key={c.key} className="flex items-center gap-3 cursor-pointer group">
                  <div
                    onClick={() => toggle(c.key)}
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition ${
                      form[c.key] ? 'bg-yellow-500 border-yellow-500' : 'border-gray-300 group-hover:border-yellow-400'
                    }`}
                  >
                    {form[c.key] && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className="text-sm text-gray-700">{c.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Other */}
          <div className="mb-8">
            <label className="text-sm font-semibold text-gray-600 mb-2 block">
              Any other conditions? (optional)
            </label>
            <textarea
              value={otherConditions}
              onChange={e => setOtherConditions(e.target.value)}
              placeholder="Describe any other health conditions..."
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 resize-none"
            />
          </div>

          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-6 text-sm text-gray-600">
            ⚠️ By submitting this form you confirm that all information is accurate.
            False declarations may put recipients at serious risk.
          </div>

          <button
            onClick={submit} disabled={loading}
            className="w-full bg-red-700 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-800 transition disabled:opacity-60"
          >
            {loading ? 'Checking Eligibility...' : 'Submit Health Declaration'}
          </button>
        </div>
      </div>
    </div>
  )
}