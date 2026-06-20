import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const logout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    navigate('/')
  }

  return (
    <nav className="bg-red-700 text-white px-4 py-4 shadow-lg relative z-50">
      <div className="flex items-center justify-between">
        <Link to="/dashboard" className="text-xl font-bold tracking-wide">
          🩸 BloodBank
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-5 text-sm font-medium">
          <Link to="/dashboard" className="hover:text-red-200 transition">Dashboard</Link>
          <Link to="/search" className="hover:text-red-200 transition">Find Donors</Link>
          <Link to="/chat" className="hover:text-red-200 transition">💬 Chat</Link>
          <Link to="/health-declaration" className="hover:text-red-200 transition">Health Check</Link>
          <Link to="/edit-profile" className="hover:text-red-200 transition">Profile</Link>
          <button
            onClick={logout}
            className="bg-white text-red-700 px-4 py-1.5 rounded-full font-semibold hover:bg-red-100 transition text-sm"
          >
            Logout
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-3 text-sm font-medium pb-2">
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="hover:text-red-200 py-1">Dashboard</Link>
          <Link to="/search" onClick={() => setMenuOpen(false)} className="hover:text-red-200 py-1">Find Donors</Link>
          <Link to="/chat" onClick={() => setMenuOpen(false)} className="hover:text-red-200 py-1">💬 Chat</Link>
          <Link to="/health-declaration" onClick={() => setMenuOpen(false)} className="hover:text-red-200 py-1">Health Check</Link>
          <Link to="/edit-profile" onClick={() => setMenuOpen(false)} className="hover:text-red-200 py-1">Profile</Link>
          <button onClick={logout} className="bg-white text-red-700 px-4 py-2 rounded-full font-semibold w-fit">Logout</button>
        </div>
      )}
    </nav>
  )
}