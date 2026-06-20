import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Search from './pages/Search'
import Chat from './pages/Chat'
import EditProfile from './pages/EditProfile'
import HealthDeclaration from './pages/HealthDeclaration'
import Navbar from './components/Navbar'
import ForgotPassword from './pages/ForgotPassword'

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('access_token')
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<PrivateRoute><Navbar /><Dashboard /></PrivateRoute>} />
        <Route path="/search" element={<PrivateRoute><Navbar /><Search /></PrivateRoute>} />
        <Route path="/chat" element={<PrivateRoute><Navbar /><Chat /></PrivateRoute>} />
        <Route path="/edit-profile" element={<PrivateRoute><Navbar /><EditProfile /></PrivateRoute>} />
        <Route path="/health-declaration" element={<PrivateRoute><Navbar /><HealthDeclaration /></PrivateRoute>} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App