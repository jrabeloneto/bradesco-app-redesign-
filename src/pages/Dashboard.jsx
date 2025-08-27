import { useState } from 'react'
import { Eye, EyeOff, ArrowUpRight, ArrowDownLeft, CreditCard, PiggyBank, Bell, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const [showBalance, setShowBalance] = useState(true)
  const { user } = useAuth()

  const quickActions = [
    { icon: ArrowUpRight, label: 'Transferir', color: 'bg-blue-500' },
    { icon: ArrowDownLeft, label: 'Receber', color: 'bg-green-500' },
    { icon: CreditCard, label: 'Cartões', color: 'bg-purple-500' },
    { icon: PiggyBank, label: 'Investir', color: 'bg-orange-500' }
  ]

  const recentTransactions = [
    {
      id: 1,
      type: 'transfer_out',
      description: 'Transferência PIX',
      recipient: 'Maria Silva',
      amount: -150.00,
      date: '2024-01-15',
      time: '14:30'
    },
    {
      id: 2,
      type: 'payment',
      description: 'Pagamento de conta',
      recipient: 'Conta de luz',
      amount: -89.50,
      date: '2024-01-14',
      time: '09:15'
    },
    {
      id: 3,
      type: 'transfer_in',
      description: 'Transferência recebida',
      recipient: 'João Santos',
      amount: 500.00,
      date: '2024-01-13',
      time: '16:45'
    }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(amount))
  }

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'transfer_out':
        return <ArrowUpRight className="h-4 w-4 text-red-500" />
      case 'transfer_in':
        return <ArrowDownLeft className="h-4 w-4 text-green-500" />
      case 'payment':
        return <CreditCard className="h-4 w-4 text-blue-500" />
      default:
        return <ArrowUpRight className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="app-header bg-red-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold">Olá, {user?.name?.split(' ')[0] || 'Usuário'}</h1>
            <p className="text-red-100 text-sm">Ag {user?.agency} • Conta {user?.account}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="p-2 hover:bg-red-700 rounded-full transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button className="p-2 hover:bg-red-700 rounded-full transition-colors">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="app-content p-4 space-y-6">
        {/* Balance Card */}
        <div className="bradesco-card bg-gradient-to-r from-red-600 to-red-700 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Saldo em conta</h2>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              {showBalance ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          
          <div className="space-y-2">
            <p className="text-3xl font-bold">
              {showBalance ? formatCurrency(user?.balance || 0) : '••••••'}
            </p>
            <p className="text-red-100 text-sm">
              Conta Corrente • Disponível para uso
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Ações rápidas</h3>
          <div className="grid grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="flex flex-col items-center p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className={`${action.color} p-3 rounded-full mb-2`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Últimas movimentações</h3>
            <button className="text-red-600 text-sm font-medium hover:text-red-700 transition-colors">
              Ver todas
            </button>
          </div>
          
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="bradesco-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-full">
                      {getTransactionIcon(transaction.type)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{transaction.recipient}</p>
                      <p className="text-xs text-gray-400">
                        {transaction.date} • {transaction.time}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount > 0 ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cards Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Meus cartões</h3>
          <div className="bradesco-card bg-gradient-to-r from-gray-800 to-gray-900 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-300">Cartão de Crédito</p>
                <p className="font-semibold">Bradesco Visa</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-300">Limite disponível</p>
                <p className="font-semibold">{formatCurrency(5000)}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-300">•••• •••• •••• 1234</p>
              <div className="flex space-x-1">
                <div className="w-8 h-5 bg-red-500 rounded"></div>
                <div className="w-8 h-5 bg-yellow-500 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

