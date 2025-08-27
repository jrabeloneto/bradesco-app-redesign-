import { useState } from 'react'
import { Eye, EyeOff, Smartphone, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '../contexts/AuthContext'

const Login = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    cpf: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  
  const { login, isLoading } = useAuth()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.cpf) {
      newErrors.cpf = 'CPF é obrigatório'
    } else if (formData.cpf.length < 11) {
      newErrors.cpf = 'CPF deve ter 11 dígitos'
    }
    
    if (!formData.password) {
      newErrors.password = 'Senha é obrigatória'
    } else if (formData.password.length < 4) {
      newErrors.password = 'Senha deve ter pelo menos 4 dígitos'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    const result = await login({
      email: formData.cpf,
      password: formData.password
    })
    
    if (result.success) {
      onLogin()
    } else {
      setErrors({ general: result.error })
    }
  }

  const formatCPF = (value) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '')
    
    // Apply CPF mask: 000.000.000-00
    if (digits.length <= 11) {
      return digits
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d)/, '$1.$2')
        .replace(/(\d{3})(\d{1,2})/, '$1-$2')
    }
    
    return digits.slice(0, 11)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo Area */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl font-bold text-red-600">B</span>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Bradesco</h1>
          <p className="text-red-100">Acesse sua conta</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* CPF Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CPF
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Smartphone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="cpf"
                  value={formatCPF(formData.cpf)}
                  onChange={(e) => handleInputChange({
                    target: {
                      name: 'cpf',
                      value: e.target.value.replace(/\D/g, '')
                    }
                  })}
                  placeholder="000.000.000-00"
                  className={`bradesco-input pl-10 ${errors.cpf ? 'border-red-500' : ''}`}
                  maxLength={14}
                />
              </div>
              {errors.cpf && (
                <p className="text-red-500 text-sm mt-1">{errors.cpf}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Digite sua senha"
                  className={`bradesco-input pl-10 pr-10 ${errors.password ? 'border-red-500' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* General Error */}
            {errors.general && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{errors.general}</p>
              </div>
            )}

            {/* Login Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bradesco-button h-12 text-base font-semibold"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Entrando...
                </div>
              ) : (
                'Entrar'
              )}
            </Button>
          </form>

          {/* Additional Options */}
          <div className="mt-6 space-y-3">
            <button className="w-full text-center text-red-600 text-sm font-medium hover:text-red-700 transition-colors">
              Esqueci minha senha
            </button>
            
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <button className="hover:text-gray-700 transition-colors">
                Primeiro acesso
              </button>
              <span>•</span>
              <button className="hover:text-gray-700 transition-colors">
                Ajuda
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-red-100 text-xs">
            Versão 2.0.0 • Seguro e confiável
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login

