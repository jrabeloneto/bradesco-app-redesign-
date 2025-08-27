# 🏦 Bradesco App Redesign

> Redesign completo do aplicativo mobile Bradesco com foco em UX/UI moderno e desenvolvimento frontend responsivo.

[![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📱 Sobre o Projeto

Este projeto representa um redesign completo do aplicativo mobile do Bradesco, desenvolvido como parte do meu portfólio de UX/UI Design e Frontend Development. O objetivo é modernizar a interface, melhorar a experiência do usuário e demonstrar competências técnicas em desenvolvimento frontend.

### 🎯 Objetivos

- **UX/UI Design:** Criar uma interface moderna, intuitiva e acessível
- **Frontend Development:** Implementar o design em código funcional
- **Mobile-First:** Otimizar para dispositivos móveis
- **Performance:** Garantir carregamento rápido e responsividade
- **Acessibilidade:** Seguir padrões WCAG 2.1

## ✨ Funcionalidades

### 🔐 Autenticação
- Login com CPF e senha
- Validação de formulários
- Estados de loading e erro
- Máscara automática de CPF

### 🏠 Dashboard
- Visualização de saldo com toggle de privacidade
- Ações rápidas (PIX, Transferências, Cartões)
- Histórico de transações recentes
- Cards de produtos bancários

### 💸 Transferências
- Interface para PIX
- Lista de contatos favoritos
- Opções TED/DOC
- Fluxo intuitivo de transferência

### 📊 Extrato
- Filtros por período
- Lista detalhada de movimentações
- Formatação de valores em Real
- Opções de exportação

### 👤 Perfil
- Informações da conta
- Configurações do usuário
- Menu de ajuda e suporte
- Logout seguro

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca JavaScript para interfaces
- **React Router DOM** - Roteamento entre páginas
- **Tailwind CSS** - Framework CSS utilitário
- **Lucide React** - Biblioteca de ícones
- **Vite** - Build tool e dev server

### Design System
- **Cores Bradesco** - Paleta oficial da marca
- **Typography** - Inter font family
- **Components** - Componentes reutilizáveis
- **Responsive Design** - Mobile-first approach

### Ferramentas
- **ESLint** - Linting de código
- **Git** - Controle de versão
- **npm** - Gerenciador de pacotes

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/jrabeloneto/bradesco-app-redesign.git
cd bradesco-app-redesign
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

### 🧪 Credenciais de Teste

Para testar o aplicativo, use:
- **CPF:** Qualquer CPF válido (ex: 123.456.789-01)
- **Senha:** Qualquer senha (ex: 1234)

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes de interface
│   └── layout/         # Componentes de layout
├── contexts/           # Context API (estado global)
├── pages/              # Páginas da aplicação
│   ├── Login.jsx       # Tela de autenticação
│   ├── Dashboard.jsx   # Página principal
│   ├── Transfer.jsx    # Transferências
│   ├── Statement.jsx   # Extrato
│   └── Profile.jsx     # Perfil do usuário
├── hooks/              # Custom hooks
├── lib/                # Utilitários e configurações
├── assets/             # Imagens e recursos estáticos
├── App.jsx             # Componente principal
├── App.css             # Estilos globais
└── main.jsx            # Ponto de entrada
```

## 🎨 Design System

### Cores Principais
- **Bradesco Red:** `#CC092F` - Cor principal da marca
- **Gradients:** Variações do vermelho para elementos visuais
- **Neutros:** Escala de cinzas para textos e backgrounds
- **Status:** Verde, azul e laranja para estados específicos

### Componentes
- **bradesco-button** - Botões com estilo da marca
- **bradesco-input** - Campos de entrada padronizados
- **bradesco-card** - Cards com sombra e bordas arredondadas
- **bottom-navigation** - Navegação inferior fixa

## 📱 Screenshots

### Tela de Login
Interface moderna com gradiente Bradesco e validação em tempo real.

### Dashboard Principal
Visão geral da conta com ações rápidas e transações recentes.

### Transferências
Fluxo simplificado para PIX e transferências tradicionais.

### Extrato
Lista organizada de movimentações com filtros intuitivos.

## 🔄 Processo de Desenvolvimento

### 1. Research & Discovery
- Análise competitiva (Nubank, Inter, Itaú)
- Entrevistas com usuários
- Identificação de pain points
- Definição de personas

### 2. Design & Prototipação
- Wireframes de baixa fidelidade
- Design system Bradesco
- Mockups de alta fidelidade
- Protótipo interativo

### 3. Desenvolvimento
- Setup do projeto React
- Implementação dos componentes
- Integração com design system
- Testes de responsividade

### 4. Testes & Refinamento
- Testes de usabilidade
- Correções de bugs
- Otimização de performance
- Documentação final

## 🎯 Próximas Funcionalidades

- [ ] Implementação de PIX completo
- [ ] Integração com APIs bancárias (simuladas)
- [ ] Modo escuro
- [ ] Notificações push
- [ ] Biometria para login
- [ ] Investimentos e produtos
- [ ] Chat de atendimento
- [ ] Configurações avançadas

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**João da Cunha Rabelo Neto**
- Desenvolvedor Frontend Junior
- Estudante de Engenharia de Software
- GitHub: [@jrabeloneto](https://github.com/jrabeloneto)
- LinkedIn: [João Rabelo](https://www.linkedin.com/in/jo%C3%A3o-rabelo-44a184330)
- Email: jrabeloneto2@gmail.com

## 🙏 Agradecimentos

- **Bradesco** - Pela inspiração do design original
- **React Team** - Pela excelente biblioteca
- **Tailwind CSS** - Pelo framework CSS incrível
- **Lucide** - Pelos ícones consistentes e modernos

---

<div align="center">
  <p>Desenvolvido com ❤️ por João Rabelo</p>
  <p>🎯 Focado em criar experiências digitais excepcionais</p>
</div>

