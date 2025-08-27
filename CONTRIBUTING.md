# 🤝 Guia de Contribuição

Obrigado por considerar contribuir com o projeto Bradesco App Redesign! Este documento fornece diretrizes para contribuições.

## 📋 Como Contribuir

### 1. Fork do Projeto
- Faça um fork do repositório
- Clone seu fork localmente
- Configure o repositório upstream

```bash
git clone https://github.com/SEU_USERNAME/bradesco-app-redesign.git
cd bradesco-app-redesign
git remote add upstream https://github.com/jrabeloneto/bradesco-app-redesign.git
```

### 2. Configuração do Ambiente
```bash
npm install
npm run dev
```

### 3. Criando uma Branch
```bash
git checkout -b feature/nome-da-feature
# ou
git checkout -b fix/nome-do-bug
```

### 4. Fazendo Mudanças
- Mantenha o código limpo e bem documentado
- Siga os padrões de código existentes
- Teste suas mudanças localmente
- Adicione comentários quando necessário

### 5. Commit das Mudanças
Use mensagens de commit claras e descritivas:

```bash
git add .
git commit -m "feat: adiciona funcionalidade de PIX"
# ou
git commit -m "fix: corrige bug na validação de CPF"
```

#### Padrões de Commit
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Mudanças na documentação
- `style:` - Formatação, ponto e vírgula, etc
- `refactor:` - Refatoração de código
- `test:` - Adição ou correção de testes
- `chore:` - Mudanças em ferramentas, configurações

### 6. Push e Pull Request
```bash
git push origin feature/nome-da-feature
```

Depois, abra um Pull Request no GitHub com:
- Título claro e descritivo
- Descrição detalhada das mudanças
- Screenshots se aplicável
- Referência a issues relacionadas

## 🎯 Tipos de Contribuição

### 🐛 Reportar Bugs
- Use o template de issue para bugs
- Inclua passos para reproduzir
- Adicione screenshots se possível
- Especifique o ambiente (browser, OS)

### ✨ Sugerir Funcionalidades
- Use o template de issue para features
- Descreva o problema que resolve
- Explique a solução proposta
- Considere alternativas

### 📝 Melhorar Documentação
- Correções de typos
- Clarificação de instruções
- Adição de exemplos
- Tradução de conteúdo

### 🎨 Melhorias de Design
- Seguir o design system Bradesco
- Manter consistência visual
- Considerar acessibilidade
- Testar em diferentes dispositivos

## 📏 Padrões de Código

### JavaScript/React
- Use ES6+ features
- Componentes funcionais com hooks
- Props bem tipadas
- Nomes descritivos para variáveis

### CSS/Tailwind
- Use classes utilitárias do Tailwind
- Mantenha consistência com o design system
- Evite CSS customizado desnecessário
- Considere responsividade

### Estrutura de Arquivos
```
src/
├── components/     # Componentes reutilizáveis
├── pages/         # Páginas da aplicação
├── contexts/      # Context API
├── hooks/         # Custom hooks
├── lib/           # Utilitários
└── assets/        # Recursos estáticos
```

## 🧪 Testes

### Antes de Submeter
- [ ] Código compila sem erros
- [ ] Aplicação funciona corretamente
- [ ] Design responsivo funciona
- [ ] Não há console.errors
- [ ] Código segue os padrões

### Testes Manuais
- Teste em diferentes navegadores
- Verifique responsividade
- Teste fluxos de usuário
- Valide acessibilidade básica

## 🚀 Deploy e Build

### Build Local
```bash
npm run build
npm run preview
```

### Verificações
- Build sem erros
- Assets carregam corretamente
- Performance adequada
- Funcionalidades preservadas

## 📞 Comunicação

### Onde Buscar Ajuda
- Issues do GitHub para bugs e features
- Discussions para perguntas gerais
- Email: jrabeloneto2@gmail.com

### Código de Conduta
- Seja respeitoso e inclusivo
- Aceite feedback construtivo
- Foque no que é melhor para o projeto
- Mantenha discussões profissionais

## 🎉 Reconhecimento

Contribuidores serão reconhecidos:
- Lista de contribuidores no README
- Menção em releases
- Agradecimento público

## 📚 Recursos Úteis

### Documentação
- [React Docs](https://reactjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)

### Ferramentas
- [React DevTools](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)

---

**Obrigado por contribuir! 🙏**

Sua contribuição ajuda a tornar este projeto melhor para todos.

