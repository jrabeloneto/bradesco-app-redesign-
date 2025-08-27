import { ArrowLeft, User, DollarSign } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'

const Transfer = () => {
  const navigate = useNavigate()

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
          <h1 className="text-lg font-semibold">Transferir</h1>
        </div>
      </div>

      {/* Content */}
      <div className="app-content p-4 space-y-6">
        {/* Transfer Options */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Como você quer transferir?</h2>
          
          <div className="space-y-3">
            <button className="w-full bradesco-card hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 rounded-full">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800">PIX</h3>
                  <p className="text-sm text-gray-500">Transferência instantânea</p>
                </div>
              </div>
            </button>

            <button className="w-full bradesco-card hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-green-100 rounded-full">
                  <User className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800">Para contato</h3>
                  <p className="text-sm text-gray-500">Transferir para seus contatos</p>
                </div>
              </div>
            </button>

            <button className="w-full bradesco-card hover:shadow-md transition-shadow">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 rounded-full">
                  <ArrowLeft className="h-6 w-6 text-purple-600" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-gray-800">TED/DOC</h3>
                  <p className="text-sm text-gray-500">Transferência tradicional</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Recent Contacts */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Contatos recentes</h3>
          <div className="space-y-3">
            {['Maria Silva', 'João Santos', 'Ana Costa'].map((name, index) => (
              <button key={index} className="w-full bradesco-card hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="font-semibold text-gray-600">{name.charAt(0)}</span>
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-gray-800">{name}</p>
                    <p className="text-sm text-gray-500">Bradesco</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Transfer

