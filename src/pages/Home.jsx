import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* Navbar */}
      <nav className="bg-red-700 text-white px-4 py-4 flex items-center justify-between shadow">
        <span className="text-xl font-bold">🩸 BloodBank</span>
        <div className="flex gap-3 text-sm font-medium">
          <Link to="/login" className="hover:text-red-200 transition">Login</Link>
          <Link to="/register" className="bg-white text-red-700 px-3 py-1.5 rounded-full font-semibold hover:bg-red-100 transition text-xs">
            Register
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-red-700 text-white py-16 px-4 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">Every Drop Counts 🩸</h1>
        <p className="text-base sm:text-lg text-red-100 max-w-2xl mx-auto mb-8">
          BloodBank connects blood donors and seekers on one platform. Find donors by blood group and city, chat in real time, and save lives.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 px-4">
          <Link to="/register" className="bg-white text-red-700 px-8 py-3 rounded-full font-bold text-base hover:bg-red-100 transition">
            Join Now
          </Link>
          <Link to="/login" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold text-base hover:bg-red-600 transition">
            Login
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="py-10 bg-red-50 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-3">
          {[
            { number: '8', label: 'Blood Groups' },
            { number: '100%', label: 'Free Platform' },
            { number: '24/7', label: 'Real-time Chat' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-4 shadow text-center">
              <div className="text-2xl sm:text-4xl font-extrabold text-red-700">{stat.number}</div>
              <div className="text-gray-600 mt-1 text-xs sm:text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-12 px-4 max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8">Why BloodBank?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { icon: '🔍', title: 'Smart Search', desc: 'Find donors by blood group and city instantly.' },
            { icon: '💬', title: 'Real-time Chat', desc: 'Connect directly with donors via live WebSocket chat.' },
            { icon: '🏥', title: 'Health Verified', desc: 'Donors pass a health eligibility check before appearing in search.' },
            { icon: '🔒', title: 'Secure & Private', desc: 'JWT authentication keeps your data safe and private.' },
            { icon: '📍', title: 'Location Based', desc: 'Search donors in your city for faster help.' },
            { icon: '🩸', title: 'Any Role', desc: 'Every user can both donate and seek blood — flexible by design.' },
          ].map((f) => (
            <div key={f.title} className="bg-white border border-red-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="text-base font-bold text-gray-800 mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-red-50 py-12 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8">How It Works</h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { step: '1', title: 'Register', desc: 'Create your account with your blood group and city.' },
            { step: '2', title: 'Search Donors', desc: 'Filter by blood group and city to find available donors.' },
            { step: '3', title: 'Connect & Save', desc: 'Chat directly with the donor and coordinate the donation.' },
          ].map((s) => (
            <div key={s.step} className="bg-white rounded-2xl p-6 shadow">
              <div className="w-10 h-10 bg-red-700 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">{s.step}</div>
              <h3 className="text-base font-bold text-gray-800 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 text-center bg-red-700 text-white">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Save a Life?</h2>
        <p className="text-red-100 mb-6 text-base">Join thousands of donors and seekers on BloodBank today.</p>
        <Link to="/register" className="bg-white text-red-700 px-8 py-3 rounded-full font-bold text-base hover:bg-red-100 transition inline-block">
          Get Started Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 text-xs sm:text-sm px-4">
        BloodBank — Built by K V V S M Surya Narayana Murthy | 2026
      </footer>
    </div>
  )
}