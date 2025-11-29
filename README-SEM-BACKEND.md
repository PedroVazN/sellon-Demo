# 🎭 SellOne CRM - Versão Demo SEM BACKEND

> **Versão simplificada que roda APENAS o frontend com dados fictícios**

Esta é uma versão ultra-simplificada do SellOne que funciona **completamente SEM BACKEND**. Todos os dados são armazenados em memória no próprio frontend.

---

## ✨ Características

- ✅ **100% Frontend** - Não precisa de backend
- ✅ **Dados em memória** - Armazenados no localStorage do navegador
- ✅ **Login simplificado** - Qualquer senha funciona
- ✅ **Funcionalidades completas** - Interface totalmente funcional
- ⚡ **Rápido de iniciar** - Apenas `npm install` e `npm start`

---

## 🚀 Como executar

### 1️⃣ Instalar dependências

```bash
cd demo/frontend
npm install
```

### 2️⃣ Iniciar o frontend

```bash
npm start
```

**OU** clique duas vezes em `RODAR-DEMO-SEM-BACKEND.bat` (Windows)

### 3️⃣ Acessar

O navegador abrirá automaticamente em: **http://localhost:3001**

---

## 🔐 Logins disponíveis

Use qualquer um destes emails (**qualquer senha funciona!**):

| Email | Perfil | Descrição |
|-------|--------|-----------|
| `admin@demo.com` | Administrador | Acesso completo |
| `joao@demo.com` | Vendedor | Tem propostas e metas |
| `maria@demo.com` | Vendedora | Vendedora ativa |

💡 **Dica**: Digite qualquer senha - todas funcionam no modo demo!

---

## 📊 Dados de exemplo

A demo já vem com:

- 👥 3 usuários (1 admin + 2 vendedores)
- 🏢 2 clientes
- 📦 2 distribuidores
- 🛍️ 4 produtos
- 📝 3 propostas (negociação, fechada, perdida)
- 🎯 2 metas mensais
- 📅 2 eventos no calendário
- 🔔 2 notificações
- 📢 2 avisos

---

## 💾 Persistência dos dados

Os dados são salvos automaticamente no **localStorage** do navegador durante a sessão. 

### Para resetar os dados:

1. Abra as Ferramentas do Desenvolvedor (F12)
2. Console
3. Digite: `localStorage.clear()`
4. Recarregue a página (F5)

---

## ⚙️ Como funciona?

O arquivo `src/services/api.ts` tem uma flag `DEMO_MODE = true` que ativa o modo demo:

```typescript
// No arquivo: demo/frontend/src/services/api.ts
const DEMO_MODE = true; // <--- Modo DEMO ativado
```

Quando ativado:
- ✅ Todas as chamadas de API são interceptadas
- ✅ Dados fictícios são retornados instantaneamente
- ✅ CRUD completo funciona em memória
- ✅ Mudanças são salvas no localStorage

---

## 🎨 Funcionalidades disponíveis

### ✅ Totalmente funcionais:
- Dashboard administrativo
- Dashboard de vendedores
- Gestão de clientes
- Gestão de produtos
- Criação e edição de propostas
- Metas e acompanhamento
- Calendário de eventos
- Notificações
- Avisos do sistema
- Perfil de usuário

### ⚠️ Limitadas:
- IA/Machine Learning (desabilitado)
- Upload de imagens (desabilitado)
- Integrações externas (WhatsApp, etc.)

---

## 📁 Estrutura

```
demo/frontend/
├── src/
│   ├── services/
│   │   ├── api.ts              ← API service (DEMO_MODE = true)
│   │   ├── mockData.ts         ← Dados fictícios
│   │   └── apiMockMethods.ts   ← Métodos mockados
│   ├── pages/                  ← Páginas do sistema
│   ├── components/             ← Componentes React
│   └── ...
├── public/
├── package.json
└── README-SEM-BACKEND.md       ← Este arquivo
```

---

## 🔧 Personalização

### Adicionar mais dados:

Edite o arquivo `src/services/mockData.ts`:

```typescript
export const mockProducts: Product[] = [
  // Adicione seus produtos aqui
  {
    _id: 'p5',
    name: 'Novo Produto',
    description: 'Descrição do produto',
    price: 100,
    // ... outros campos
  }
];
```

### Desativar modo DEMO:

No arquivo `src/services/api.ts`, altere:

```typescript
const DEMO_MODE = false; // <--- Desativa modo demo
```

E configure a URL da API real:

```typescript
const API_BASE_URL = 'http://seu-backend.com/api';
```

---

## ⚡ Vantagens desta versão

✅ **Fácil de demonstrar** - Sem precisar configurar backend  
✅ **Rápido** - Inicia em segundos  
✅ **Portátil** - Funciona em qualquer máquina com Node.js  
✅ **Independente** - Não precisa de MongoDB ou servidor  
✅ **Perfeito para apresentações** - Dados sempre consistentes  

---

## ⚠️ Limitações

❌ **Dados não persistem entre recargas** - Resetam ao recarregar a página (mas salvos no localStorage)  
❌ **Sem autenticação real** - Qualquer senha é aceita  
❌ **Sem validações de backend** - Validações apenas no frontend  
❌ **Sem IA real** - Funcionalidades de ML desabilitadas  
❌ **Compartilhamento impossível** - Cada usuário tem sua própria cópia local  

---

## 🆘 Solução de problemas

### Porta 3001 em uso?

```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <numero_do_pid> /F
```

### Erro ao instalar dependências?

```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Dados ficaram bagunçados?

Limpe o localStorage:
1. F12 (Ferramentas do Desenvolvedor)
2. Application → Storage → Local Storage
3. Clique direito → Clear
4. F5 para recarregar

---

## 📚 Documentação completa

Para a versão completa com backend, veja o arquivo `README.md` na raiz da pasta demo.

---

## 🎉 Pronto para usar!

Agora é só explorar o sistema! Todos os dados são fictícios e você pode criar, editar e deletar à vontade.

**Desenvolvido com ❤️ pela equipe SellOne**

