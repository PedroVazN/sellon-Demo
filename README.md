# 🎭 SellOne CRM - Versão DEMO

> **Versão de demonstração do sistema SellOne CRM com dados fictícios**

Esta é uma versão demo completa do SellOne, um sistema de CRM/ERP para gestão de vendas, propostas, clientes e metas. Esta versão funciona **sem conexão com MongoDB**, usando apenas dados em memória para fins de demonstração.

---

## 📋 Sobre esta versão DEMO

- ✅ **Backend simplificado** - sem dependência de MongoDB
- ✅ **Dados fictícios** - clientes, produtos, propostas e usuários de exemplo
- ✅ **Todas as funcionalidades** - interface completa para explorar o sistema
- ⚠️ **Dados em memória** - resetam ao reiniciar o servidor
- 🎯 **Perfeito para apresentações** e demonstrações de funcionalidades

---

## 🚀 Como executar

### 📦 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn

### 1️⃣ Instalar dependências

#### Backend:
```bash
cd demo/backend
npm install
```

#### Frontend:
```bash
cd demo/frontend
npm install
```

### 2️⃣ Iniciar os servidores

#### Terminal 1 - Backend (porta 3000):
```bash
cd demo/backend
npm start
```

Você verá uma mensagem assim:
```
=============================================================
🎭 SELLONE - VERSÃO DEMO
=============================================================
🚀 Servidor rodando na porta 3000
🌐 URL: http://localhost:3000
📊 API: http://localhost:3000/api
...
```

#### Terminal 2 - Frontend (porta 3001):
```bash
cd demo/frontend
npm start
```

O navegador abrirá automaticamente em `http://localhost:3001`

---

## 👥 Usuários de teste

Você pode fazer login com qualquer um destes usuários (qualquer senha funciona):

| Email | Papel | Descrição |
|-------|-------|-----------|
| `admin@demo.com` | Admin | Acesso completo ao sistema |
| `joao@demo.com` | Vendedor | João Vendedor (tem propostas e metas) |
| `maria@demo.com` | Vendedora | Maria Vendedora |

💡 **Dica**: Na versão demo, qualquer senha é aceita para facilitar os testes!

---

## 📊 Dados de exemplo incluídos

A demo já vem com:

- 👥 **3 usuários** (1 admin + 2 vendedores)
- 🏢 **2 clientes** cadastrados
- 📦 **2 distribuidores**
- 🛍️ **4 produtos** (Redes e Segurança)
- 📝 **3 propostas** (negociação, fechada e perdida)
- 🎯 **2 metas** mensais para os vendedores
- 📅 **2 eventos** no calendário
- 🔔 **2 notificações** de exemplo
- 📢 **2 avisos** do sistema

---

## 🎨 Funcionalidades disponíveis

### 🏠 Dashboard
- Visão geral de vendas e propostas
- Gráficos de desempenho
- Metas e progresso
- Avisos e notificações

### 📝 Propostas
- Criar novas propostas
- Gerenciar status (negociação, fechada, perdida)
- Visualizar detalhes e histórico
- Filtros por status e vendedor

### 👥 Clientes
- Cadastro completo com CNPJ
- Dados de contato e endereço
- Classificação (Provedor, Revenda, Outros)
- Histórico de propostas

### 📦 Distribuidores
- Cadastro de fornecedores
- Informações de frete e pedido mínimo
- Condições de atendimento
- Gestão de contatos

### 🛍️ Produtos
- Catálogo de produtos
- Controle de estoque
- Categorias e marcas
- Preços e custos

### 🎯 Metas
- Definir metas individuais ou em equipe
- Acompanhamento em tempo real
- Progresso visual
- Notificações de marcos

### 📅 Calendário
- Agendamento de reuniões e ligações
- Follow-up de propostas
- Lembretes automáticos
- Integração com clientes

### 🔔 Notificações
- Alertas de metas
- Atualizações de propostas
- Avisos do sistema
- Marcar como lido

### 📊 Relatórios
- Dashboard de vendas
- Análise de propostas
- Desempenho por vendedor
- Gráficos e métricas

---

## 🔧 Estrutura do projeto

```
demo/
├── backend/
│   ├── server-demo.js       # Servidor com dados em memória
│   └── package.json         # Dependências mínimas
│
└── frontend/
    ├── src/
    │   ├── components/      # Componentes React
    │   ├── pages/           # Páginas do sistema
    │   ├── services/        # API service
    │   ├── contexts/        # Contextos (Auth, Toast)
    │   ├── styles/          # Estilos globais e tema
    │   └── utils/           # Utilitários
    ├── public/              # Arquivos públicos
    └── package.json         # Dependências do frontend
```

---

## ⚙️ Configuração

### Backend

O backend já está configurado para rodar na porta **3000** sem necessidade de variáveis de ambiente.

### Frontend

O frontend está configurado para se conectar ao backend local:
- **API URL**: `http://localhost:3000/api`
- **Porta Frontend**: `3001`

Essas configurações já estão no `package.json` do frontend.

---

## 🎯 Testando funcionalidades

### 1. Fazer Login
1. Acesse `http://localhost:3001`
2. Use `admin@demo.com` (ou qualquer email de teste)
3. Digite qualquer senha
4. Clique em "Entrar"

### 2. Explorar o Dashboard
- Veja estatísticas de vendas
- Confira as metas dos vendedores
- Leia os avisos do sistema

### 3. Criar uma nova Proposta
1. Vá em **Propostas** > **Nova Proposta**
2. Selecione um cliente e distribuidor
3. Adicione produtos
4. Defina condições de pagamento
5. Salve a proposta

### 4. Gerenciar Metas
1. Acesse **Metas**
2. Veja o progresso das metas ativas
3. Crie uma nova meta
4. Acompanhe os marcos alcançados

### 5. Calendário
1. Vá em **Calendário**
2. Veja os eventos agendados
3. Crie um novo compromisso
4. Configure lembretes

---

## ⚠️ Limitações da versão DEMO

- ❌ **Dados não persistem** - ao reiniciar o servidor, os dados retornam ao estado inicial
- ❌ **Sem autenticação real** - qualquer senha é aceita no login
- ❌ **IA desabilitada** - funcionalidades de machine learning não disponíveis
- ❌ **Sem upload de imagens** - recursos de upload estão desabilitados
- ❌ **APIs externas desabilitadas** - WhatsApp e integrações externas não funcionam

---

## 🔄 Reset dos dados

Para resetar os dados para o estado inicial:

1. **Pare o servidor backend** (Ctrl+C no terminal)
2. **Inicie novamente**: `npm start`

Todos os dados voltarão ao estado original com os exemplos pré-configurados.

---

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- 💻 Desktop
- 📱 Tablets
- 📞 Smartphones

---

## 🆘 Problemas comuns

### Porta em uso
Se a porta 3000 ou 3001 estiver em uso:

**Backend (porta 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <numero_do_pid> /F
```

**Frontend (porta 3001):**
```bash
# Windows
netstat -ano | findstr :3001
taskkill /PID <numero_do_pid> /F
```

### Erro ao instalar dependências
```bash
# Limpar cache do npm
npm cache clean --force

# Deletar node_modules e reinstalar
rm -rf node_modules
npm install
```

---

## 📞 Suporte

Esta é uma versão de demonstração. Para mais informações sobre a versão completa do SellOne CRM, entre em contato.

---

## 📝 Licença

Este é um projeto de demonstração. Todos os dados são fictícios e criados apenas para fins de teste.

---

## 🎉 Aproveite a demonstração!

Explore todas as funcionalidades, teste os fluxos de trabalho e veja como o SellOne pode transformar a gestão de vendas da sua empresa!

**Desenvolvido com ❤️ pela equipe SellOne**


