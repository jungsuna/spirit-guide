import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  const menuItems = [
    { path: '/compatibility', label: '💕 연애 궁합' },
    { path: '/tarot', label: '🔮 타로카드' },
    { path: '/mbti', label: '🧠 MBTI' },
  ]

  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-purple-900/40 backdrop-blur-sm sticky top-0 z-50" style={{ background: 'rgba(13,13,26,0.85)' }}>
      {/* 로고 */}
      <Link to="/" className="text-2xl font-black shimmer-text tracking-tight">
        ✨ Spirit Guide
      </Link>

      {/* 메뉴 */}
      <div className="flex gap-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`px-5 py-3 rounded-2xl text-base font-semibold transition-all duration-300 ${
              isActive(item.path)
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                : 'text-purple-300 hover:bg-purple-900/40 hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
