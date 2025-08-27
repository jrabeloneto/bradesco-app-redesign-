import { Home, ArrowUpRight, FileText, User } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const Navigation = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const navItems = [
    { icon: Home, label: 'Início', path: '/dashboard' },
    { icon: ArrowUpRight, label: 'Transferir', path: '/transfer' },
    { icon: FileText, label: 'Extrato', path: '/statement' },
    { icon: User, label: 'Perfil', path: '/profile' }
  ]

  const isActive = (path) => {
    if (path === '/dashboard' && location.pathname === '/') return true
    return location.pathname === path
  }

  return (
    <div className="bottom-navigation">
      <div className="flex items-center justify-around h-full">
        {navItems.map((item, index) => (
          <button
            key={index}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center justify-center space-y-1 p-2 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'text-red-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <item.icon className={`h-5 w-5 ${isActive(item.path) ? 'text-red-600' : ''}`} />
            <span className={`text-xs font-medium ${isActive(item.path) ? 'text-red-600' : ''}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default Navigation

