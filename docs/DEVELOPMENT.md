# 🛠️ Guia de Desenvolvimento

Este documento contém informações técnicas detalhadas para desenvolvedores que querem contribuir ou entender o projeto.

## 🏗️ Arquitetura do Projeto

### Estrutura Geral
```
bradesco-app-redesign/
├── public/                 # Arquivos estáticos
├── src/                   # Código fonte
│   ├── components/        # Componentes React
│   ├── pages/            # Páginas da aplicação
│   ├── contexts/         # Context API
│   ├── hooks/            # Custom hooks
│   ├── lib/              # Utilitários
│   └── assets/           # Recursos (imagens, etc)
├── docs/                 # Documentação
└── .github/              # Templates GitHub
```

### Fluxo de Dados
```
App.jsx
├── AuthProvider (Context)
├── Router
└── Pages
    ├── Login
    ├── Dashboard
    ├── Transfer
    ├── Statement
    └── Profile
```

## 🎨 Design System

### Cores
```css
/* Cores Principais */
--bradesco-red: #CC092F
--bradesco-red-600: #A50726
--bradesco-blue: #0066CC
--bradesco-green: #00AA44
--bradesco-orange: #FF6600

/* Neutros */
--gray-50: #F9FAFB
--gray-100: #F3F4F6
--gray-500: #6B7280
--gray-900: #111827
```

### Typography
```css
/* Font Family */
font-family: 'Inter', system-ui, sans-serif

/* Tamanhos */
text-xs: 12px
text-sm: 14px
text-base: 16px
text-lg: 18px
text-xl: 20px
text-2xl: 24px
text-3xl: 30px
```

### Componentes Base
```jsx
// Botão Bradesco
<button className="bradesco-button">
  Entrar
</button>

// Input Bradesco
<input className="bradesco-input" />

// Card Bradesco
<div className="bradesco-card">
  Conteúdo
</div>
```

## 📱 Responsividade

### Breakpoints
```css
/* Mobile First */
sm: 640px   /* Tablet pequeno */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop pequeno */
xl: 1280px  /* Desktop */
2xl: 1536px /* Desktop grande */
```

### Container Mobile
```css
.mobile-container {
  max-width: 375px;
  margin: 0 auto;
  min-height: 100vh;
}
```

## 🔧 Configurações

### Tailwind CSS
```js
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'bradesco-red': '#CC092F',
        // ...outras cores
      }
    }
  }
}
```

### Vite
```js
// vite.config.js
export default {
  plugins: [react()],
  server: {
    port: 5173,
    host: true
  }
}
```

## 🎯 Componentes Principais

### AuthContext
```jsx
// Gerencia estado de autenticação
const { user, login, logout, isLoading } = useAuth()
```

### Navigation
```jsx
// Navegação inferior fixa
<Navigation />
```

### Pages
```jsx
// Estrutura padrão das páginas
function PageName() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="app-header">
        {/* Header */}
      </div>
      <div className="app-content">
        {/* Conteúdo */}
      </div>
    </div>
  )
}
```

## 🔄 Estado e Dados

### Context API
```jsx
// AuthContext.jsx
const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  // ...lógica de autenticação
}
```

### Dados Mockados
```jsx
// Dados simulados para desenvolvimento
const mockUser = {
  id: '12345',
  name: 'João Silva',
  account: '12345-6',
  balance: 2547.89
}
```

## 🎨 Styling Guidelines

### Classes Utilitárias
```jsx
// Preferir classes do Tailwind
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm">
```

### Classes Customizadas
```css
/* Apenas quando necessário */
.bradesco-button {
  @apply bg-bradesco-red text-white font-semibold py-3 px-6 rounded-lg;
}
```

### Animações
```css
/* Transições suaves */
.transition-colors {
  transition: color 0.2s ease;
}

/* Animações customizadas */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

## 🧪 Testes e Debugging

### Console Logs
```jsx
// Para debugging
console.log('User data:', user)
console.error('Login failed:', error)
```

### React DevTools
- Instalar extensão do Chrome
- Inspecionar componentes e estado
- Verificar re-renders

### Network Tab
- Verificar requests (quando implementadas)
- Monitorar performance
- Debug de assets

## 🚀 Build e Deploy

### Comandos Principais
```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Linting
npm run lint
```

### Otimizações
```jsx
// Lazy loading de componentes
const Dashboard = lazy(() => import('./pages/Dashboard'))

// Memoização quando necessário
const MemoizedComponent = memo(Component)
```

## 📊 Performance

### Métricas Alvo
- **First Contentful Paint:** < 1.5s
- **Largest Contentful Paint:** < 2.5s
- **Cumulative Layout Shift:** < 0.1
- **First Input Delay:** < 100ms

### Otimizações Implementadas
- Vite para build rápido
- Tailwind CSS purging
- Componentes otimizados
- Assets comprimidos

## 🔒 Segurança

### Boas Práticas
```jsx
// Sanitização de inputs
const sanitizedCPF = cpf.replace(/\D/g, '')

// Validação de formulários
if (!isValidCPF(cpf)) {
  setError('CPF inválido')
}
```

### Dados Sensíveis
- Nunca commitar credenciais
- Usar variáveis de ambiente
- Validar inputs do usuário

## 🐛 Debugging Common Issues

### CSS não aplicando
1. Verificar se Tailwind está configurado
2. Checar se classes existem
3. Verificar ordem de importação

### Componente não renderizando
1. Verificar imports
2. Checar props obrigatórias
3. Verificar estado do componente

### Roteamento não funcionando
1. Verificar BrowserRouter
2. Checar paths das rotas
3. Verificar componentes das rotas

## 📚 Recursos Úteis

### Documentação
- [React Docs](https://reactjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

### Ferramentas
- React DevTools
- Tailwind CSS IntelliSense
- ES7+ React/Redux/React-Native snippets

### Inspiração
- [Dribbble - Banking Apps](https://dribbble.com/tags/banking_app)
- [Behance - Mobile Banking](https://www.behance.net/search/projects?search=mobile%20banking)

---

**Happy Coding! 🚀**

