import { ArrowLeft, Filter, Download } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Statement = () => {
  const navigate = useNavigate()

  const transactions = [
    { id: 1, date: '15/01/2024', description: 'Transferência PIX', recipient: 'Maria Silva', amount: -150.00 },
    { id: 2, date: '14/01/2024', description: 'Pagamento de conta', recipient: 'Conta de luz', amount: -89.50 },
    { id: 3, date: '13/01/2024', description: 'Transferência recebida', recipient: 'João Santos', amount: 500.00 },
    { id: 4, date: '12/01/2024', description: 'Compra no débito', recipient: 'Supermercado ABC', amount: -75.30 },
    { id: 5, date: '11/01/2024', description: 'Depósito', recipient: 'Agência 1234', amount: 1000.00 }
  ]

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(Math.abs(amount))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="app-header">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold">Extrato</h1>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Filter className="h-5 w-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Download className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="app-content p-4 space-y-4">
        {/* Period Selector */}
        <div className="bradesco-card">
          <h3 className="font-semibold text-gray-800 mb-3">Período</h3>
          <div className="flex space-x-2">
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium">
              Este mês
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              Últimos 30 dias
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
              Personalizado
            </button>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="bradesco-card">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-800">{transaction.description}</p>
                    <p className={`font-semibold ${
                      transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.amount > 0 ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </p>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">{transaction.recipient}</p>
                  <p className="text-xs text-gray-400">{transaction.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center py-4">
          <button className="text-red-600 font-medium hover:text-red-700 transition-colors">
            Carregar mais transações
          </button>
        </div>
      </div>
    </div>
  )
}

export default Statement

