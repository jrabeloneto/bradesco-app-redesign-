import { ArrowLeft, Settings, HelpCircle, Shield, LogOut, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Profile = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const menuItems = [
    { icon: Settings, label: 'Configurações', action: () => {} },
    { icon: Shield, label: 'Segurança', action: () => {} },
    { icon: HelpCircle, label: 'Ajuda', action: () => {} },
    { icon: LogOut, label: 'Sair', action: () => { logout(); navigate('/') }, danger: true }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="app-header">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-semibold">Perfil</h1>
        </div>
      </div>

      {/* Content */}
      <div className="app-content p-4 space-y-6">
        {/* User Info */}
        <div className="bradesco-card">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-800">{user?.name || 'Usuário'}</h2>
              <p className="text-gray-500">{user?.email || 'email@exemplo.com'}</p>
              <p className="text-sm text-gray-400">
                Ag {user?.agency} • Conta {user?.account}
              </p>
            </div>
          </div>
        </div>

        {/* Account Summary */}
        <div className="bradesco-card">
          <h3 className="font-semibold text-gray-800 mb-4">Resumo da conta</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Tipo de conta</span>
              <span className="font-medium">Conta Corrente</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cliente desde</span>
              <span className="font-medium">Janeiro 2020</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status</span>
              <span className="font-medium text-green-600">Ativo</span>
            </div>
          </div>
        </div>

        {/* Menu Options */}
        <div className="space-y-3">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className={`w-full bradesco-card hover:shadow-md transition-shadow ${
                item.danger ? 'hover:bg-red-50' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${
                    item.danger ? 'bg-red-100' : 'bg-gray-100'
                  }`}>
                    <item.icon className={`h-5 w-5 ${
                      item.danger ? 'text-red-600' : 'text-gray-600'
                    }`} />
                  </div>
                  <span className={`font-medium ${
                    item.danger ? 'text-red-600' : 'text-gray-800'
                  }`}>
                    {item.label}
                  </span>
                </div>
                <ChevronRight className={`h-5 w-5 ${
                  item.danger ? 'text-red-400' : 'text-gray-400'
                }`} />
              </div>
            </button>
          ))}
        </div>

        {/* App Info */}
        <div className="text-center text-gray-500 text-sm space-y-1">
          <p>Bradesco App Redesign</p>
          <p>Versão 2.0.0</p>
          <p>© 2024 Bradesco S.A.</p>
        </div>
      </div>
    </div>
  )
}

export default Profile

