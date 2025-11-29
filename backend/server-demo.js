const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({
  origin: '*',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===============================================
// DADOS FICTÍCIOS EM MEMÓRIA - VERSÃO DEMO
// ===============================================

// Usuários de demonstração
let users = [
  {
    _id: '1',
    name: 'Admin Demo',
    email: 'admin@demo.com',
    password: '$2a$10$abc123', // senha: demo123
    role: 'admin',
    phone: '(11) 98765-4321',
    isActive: true,
    createdAt: '2024-01-15T10:00:00.000Z',
    updatedAt: '2024-01-15T10:00:00.000Z'
  },
  {
    _id: '2',
    name: 'João Vendedor',
    email: 'joao@demo.com',
    password: '$2a$10$abc123',
    role: 'vendedor',
    phone: '(11) 91234-5678',
    isActive: true,
    createdAt: '2024-01-20T10:00:00.000Z',
    updatedAt: '2024-01-20T10:00:00.000Z'
  },
  {
    _id: '3',
    name: 'Maria Vendedora',
    email: 'maria@demo.com',
    password: '$2a$10$abc123',
    role: 'vendedor',
    phone: '(11) 92345-6789',
    isActive: true,
    createdAt: '2024-01-22T10:00:00.000Z',
    updatedAt: '2024-01-22T10:00:00.000Z'
  }
];

// Clientes de demonstração
let clients = [
  {
    _id: 'c1',
    cnpj: '12.345.678/0001-90',
    razaoSocial: 'Empresa Demo LTDA',
    nomeFantasia: 'Demo Corp',
    contato: {
      nome: 'Carlos Silva',
      email: 'carlos@democorp.com',
      telefone: '(11) 3456-7890',
      cargo: 'Gerente de TI'
    },
    endereco: {
      cep: '01234-567',
      logradouro: 'Rua Demo',
      numero: '100',
      complemento: 'Sala 5',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    classificacao: 'PROVEDOR',
    observacoes: 'Cliente de demonstração',
    isActive: true,
    createdBy: users[0],
    createdAt: '2024-02-01T10:00:00.000Z',
    updatedAt: '2024-02-01T10:00:00.000Z'
  },
  {
    _id: 'c2',
    cnpj: '98.765.432/0001-10',
    razaoSocial: 'Tech Solutions S.A.',
    nomeFantasia: 'TechSol',
    contato: {
      nome: 'Ana Paula',
      email: 'ana@techsol.com',
      telefone: '(11) 4567-8901',
      cargo: 'Diretora'
    },
    endereco: {
      cep: '04567-890',
      logradouro: 'Av. Paulista',
      numero: '1000',
      bairro: 'Bela Vista',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    classificacao: 'REVENDA',
    isActive: true,
    createdBy: users[1],
    createdAt: '2024-02-10T10:00:00.000Z',
    updatedAt: '2024-02-10T10:00:00.000Z'
  }
];

// Distribuidores de demonstração
let distributors = [
  {
    _id: 'd1',
    apelido: 'DistFast',
    razaoSocial: 'Distribuidora Fast LTDA',
    cnpj: '11.222.333/0001-44',
    idDistribuidor: 'DIST001',
    contato: {
      nome: 'Roberto Alves',
      email: 'roberto@distfast.com',
      telefone: '(11) 5678-9012',
      cargo: 'Representante Comercial'
    },
    origem: 'Nacional',
    atendimento: {
      horario: '08:00 às 18:00',
      dias: 'Segunda a Sexta',
      observacoes: 'Atendimento via WhatsApp'
    },
    frete: {
      tipo: 'CIF',
      valor: 150,
      prazo: 5,
      observacoes: 'Frete grátis acima de R$ 5.000'
    },
    pedidoMinimo: {
      valor: 1000,
      observacoes: 'Pedido mínimo R$ 1.000'
    },
    endereco: {
      cep: '07890-123',
      logradouro: 'Rua Industrial',
      numero: '500',
      bairro: 'Distrito Industrial',
      cidade: 'Guarulhos',
      uf: 'SP'
    },
    isActive: true,
    createdBy: users[0],
    createdAt: '2024-01-25T10:00:00.000Z',
    updatedAt: '2024-01-25T10:00:00.000Z'
  },
  {
    _id: 'd2',
    apelido: 'MegaDist',
    razaoSocial: 'Mega Distribuidora S.A.',
    cnpj: '22.333.444/0001-55',
    idDistribuidor: 'DIST002',
    contato: {
      nome: 'Patricia Santos',
      email: 'patricia@megadist.com',
      telefone: '(11) 6789-0123',
      cargo: 'Gerente de Vendas'
    },
    origem: 'Internacional',
    atendimento: {
      horario: '09:00 às 19:00',
      dias: 'Segunda a Sábado'
    },
    frete: {
      tipo: 'FOB',
      prazo: 3
    },
    pedidoMinimo: {
      valor: 2000
    },
    endereco: {
      cep: '08901-234',
      logradouro: 'Av. dos Importadores',
      numero: '1500',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    isActive: true,
    createdBy: users[0],
    createdAt: '2024-01-28T10:00:00.000Z',
    updatedAt: '2024-01-28T10:00:00.000Z'
  }
];

// Produtos de demonstração
let products = [
  {
    _id: 'p1',
    name: 'Roteador WiFi 6 Pro',
    description: 'Roteador de alta performance com WiFi 6',
    price: 450,
    cost: 280,
    category: 'Redes',
    brand: 'TechNet',
    sku: 'RTR-WF6-001',
    barcode: '7891234567890',
    stock: { current: 45, min: 10, max: 100 },
    isActive: true,
    createdAt: '2024-01-10T10:00:00.000Z',
    updatedAt: '2024-01-10T10:00:00.000Z'
  },
  {
    _id: 'p2',
    name: 'Switch Gigabit 24 Portas',
    description: 'Switch gerenciável 24 portas Gigabit Ethernet',
    price: 1200,
    cost: 750,
    category: 'Redes',
    brand: 'NetPro',
    sku: 'SWT-GB24-001',
    barcode: '7891234567891',
    stock: { current: 18, min: 5, max: 50 },
    isActive: true,
    createdAt: '2024-01-11T10:00:00.000Z',
    updatedAt: '2024-01-11T10:00:00.000Z'
  },
  {
    _id: 'p3',
    name: 'Câmera IP 4K',
    description: 'Câmera de segurança IP com resolução 4K',
    price: 850,
    cost: 520,
    category: 'Segurança',
    brand: 'SecureCam',
    sku: 'CAM-IP4K-001',
    barcode: '7891234567892',
    stock: { current: 32, min: 8, max: 80 },
    isActive: true,
    createdAt: '2024-01-12T10:00:00.000Z',
    updatedAt: '2024-01-12T10:00:00.000Z'
  },
  {
    _id: 'p4',
    name: 'Access Point AC1750',
    description: 'Ponto de acesso wireless AC1750 dual band',
    price: 320,
    cost: 195,
    category: 'Redes',
    brand: 'WifiMax',
    sku: 'AP-AC1750-001',
    barcode: '7891234567893',
    stock: { current: 55, min: 15, max: 120 },
    isActive: true,
    createdAt: '2024-01-13T10:00:00.000Z',
    updatedAt: '2024-01-13T10:00:00.000Z'
  }
];

// Propostas de demonstração
let proposals = [
  {
    _id: 'pr1',
    proposalNumber: 'PROP-2024-001',
    client: {
      name: 'Carlos Silva',
      email: 'carlos@democorp.com',
      phone: '(11) 3456-7890',
      company: 'Empresa Demo LTDA',
      cnpj: '12.345.678/0001-90',
      razaoSocial: 'Empresa Demo LTDA'
    },
    seller: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com'
    },
    distributor: {
      _id: 'd1',
      apelido: 'DistFast',
      razaoSocial: 'Distribuidora Fast LTDA',
      cnpj: '11.222.333/0001-44'
    },
    items: [
      {
        product: {
          _id: 'p1',
          name: 'Roteador WiFi 6 Pro',
          description: 'Roteador de alta performance com WiFi 6',
          category: 'Redes'
        },
        quantity: 10,
        unitPrice: 450,
        discount: 0,
        total: 4500
      },
      {
        product: {
          _id: 'p2',
          name: 'Switch Gigabit 24 Portas',
          description: 'Switch gerenciável 24 portas Gigabit Ethernet',
          category: 'Redes'
        },
        quantity: 5,
        unitPrice: 1200,
        discount: 100,
        total: 5900
      }
    ],
    subtotal: 10400,
    discount: 100,
    total: 10300,
    paymentCondition: '30/60 dias',
    observations: 'Cliente interessado em ampliar o pedido no próximo mês',
    status: 'venda_fechada',
    validUntil: '2024-03-31T23:59:59.000Z',
    createdBy: users[1],
    createdAt: '2024-02-15T10:00:00.000Z',
    updatedAt: '2024-02-16T14:30:00.000Z'
  },
  {
    _id: 'pr2',
    proposalNumber: 'PROP-2024-002',
    client: {
      name: 'Ana Paula',
      email: 'ana@techsol.com',
      phone: '(11) 4567-8901',
      company: 'Tech Solutions S.A.',
      razaoSocial: 'Tech Solutions S.A.'
    },
    seller: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com'
    },
    distributor: {
      _id: 'd2',
      apelido: 'MegaDist',
      razaoSocial: 'Mega Distribuidora S.A.',
      cnpj: '22.333.444/0001-55'
    },
    items: [
      {
        product: {
          _id: 'p3',
          name: 'Câmera IP 4K',
          description: 'Câmera de segurança IP com resolução 4K',
          category: 'Segurança'
        },
        quantity: 20,
        unitPrice: 850,
        discount: 200,
        total: 16800
      }
    ],
    subtotal: 17000,
    discount: 200,
    total: 16800,
    paymentCondition: 'À vista',
    observations: 'Projeto de segurança para 3 lojas',
    status: 'negociacao',
    validUntil: '2024-04-15T23:59:59.000Z',
    createdBy: users[2],
    createdAt: '2024-02-20T10:00:00.000Z',
    updatedAt: '2024-02-20T10:00:00.000Z'
  },
  {
    _id: 'pr3',
    proposalNumber: 'PROP-2024-003',
    client: {
      name: 'Carlos Silva',
      email: 'carlos@democorp.com',
      phone: '(11) 3456-7890',
      company: 'Empresa Demo LTDA'
    },
    seller: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com'
    },
    distributor: {
      _id: 'd1',
      apelido: 'DistFast',
      razaoSocial: 'Distribuidora Fast LTDA'
    },
    items: [
      {
        product: {
          _id: 'p4',
          name: 'Access Point AC1750',
          description: 'Ponto de acesso wireless AC1750 dual band',
          category: 'Redes'
        },
        quantity: 15,
        unitPrice: 320,
        discount: 0,
        total: 4800
      }
    ],
    subtotal: 4800,
    discount: 0,
    total: 4800,
    paymentCondition: '30 dias',
    status: 'venda_perdida',
    lossReason: 'preco_concorrente',
    lossDescription: 'Concorrente ofereceu preço 10% menor',
    lossDate: '2024-02-25T10:00:00.000Z',
    validUntil: '2024-03-20T23:59:59.000Z',
    createdBy: users[1],
    createdAt: '2024-02-18T10:00:00.000Z',
    updatedAt: '2024-02-25T10:00:00.000Z'
  }
];

// Metas de demonstração
let goals = [
  {
    _id: 'g1',
    title: 'Meta de Vendas Mensal - João',
    description: 'Alcançar R$ 50.000 em vendas fechadas',
    type: 'monthly',
    category: 'sales',
    targetValue: 50000,
    currentValue: 10300,
    unit: 'currency',
    period: {
      startDate: '2024-02-01T00:00:00.000Z',
      endDate: '2024-02-29T23:59:59.000Z',
      year: 2024,
      month: 2
    },
    status: 'active',
    priority: 'high',
    assignedTo: '2',
    createdBy: users[0],
    progress: {
      percentage: 20.6,
      lastUpdated: '2024-02-16T14:30:00.000Z',
      milestones: [
        {
          date: '2024-02-16',
          value: 10300,
          description: 'Venda fechada: PROP-2024-001'
        }
      ],
      countedProposals: ['pr1']
    },
    rewards: {
      enabled: true,
      description: 'Bônus de R$ 1.000',
      points: 100
    },
    notifications: {
      enabled: true,
      frequency: 'weekly',
      threshold: 80
    },
    isRecurring: true,
    createdAt: '2024-02-01T10:00:00.000Z',
    updatedAt: '2024-02-16T14:30:00.000Z'
  },
  {
    _id: 'g2',
    title: 'Meta de Vendas Mensal - Maria',
    description: 'Alcançar R$ 45.000 em vendas fechadas',
    type: 'monthly',
    category: 'sales',
    targetValue: 45000,
    currentValue: 0,
    unit: 'currency',
    period: {
      startDate: '2024-02-01T00:00:00.000Z',
      endDate: '2024-02-29T23:59:59.000Z',
      year: 2024,
      month: 2
    },
    status: 'active',
    priority: 'high',
    assignedTo: '3',
    createdBy: users[0],
    progress: {
      percentage: 0,
      lastUpdated: '2024-02-01T10:00:00.000Z',
      milestones: [],
      countedProposals: []
    },
    rewards: {
      enabled: true,
      description: 'Bônus de R$ 900',
      points: 90
    },
    notifications: {
      enabled: true,
      frequency: 'weekly',
      threshold: 80
    },
    isRecurring: true,
    createdAt: '2024-02-01T10:00:00.000Z',
    updatedAt: '2024-02-01T10:00:00.000Z'
  }
];

// Eventos/Calendário de demonstração
let events = [
  {
    _id: 'e1',
    title: 'Reunião com Cliente Demo Corp',
    description: 'Apresentação de novos produtos',
    startDate: '2024-03-15',
    endDate: '2024-03-15',
    startTime: '10:00',
    endTime: '11:30',
    type: 'meeting',
    priority: 'high',
    status: 'scheduled',
    client: {
      _id: 'c1',
      name: 'Carlos Silva',
      email: 'carlos@democorp.com',
      phone: '(11) 3456-7890'
    },
    location: 'Rua Demo, 100 - São Paulo/SP',
    notes: 'Levar catálogo atualizado',
    reminder: {
      enabled: true,
      minutes: 30
    },
    createdBy: users[1],
    createdAt: '2024-02-20T10:00:00.000Z',
    updatedAt: '2024-02-20T10:00:00.000Z'
  },
  {
    _id: 'e2',
    title: 'Follow-up Proposta TechSol',
    description: 'Acompanhamento da proposta de câmeras',
    startDate: '2024-03-10',
    endDate: '2024-03-10',
    startTime: '14:00',
    endTime: '15:00',
    type: 'call',
    priority: 'medium',
    status: 'scheduled',
    client: {
      _id: 'c2',
      name: 'Ana Paula',
      email: 'ana@techsol.com',
      phone: '(11) 4567-8901'
    },
    notes: 'Verificar aprovação do orçamento',
    reminder: {
      enabled: true,
      minutes: 60
    },
    createdBy: users[2],
    createdAt: '2024-02-21T10:00:00.000Z',
    updatedAt: '2024-02-21T10:00:00.000Z'
  }
];

// Notificações de demonstração
let notifications = [
  {
    _id: 'n1',
    title: 'Meta Atualizada',
    message: 'Sua meta de vendas foi atualizada: 20.6% concluída',
    type: 'goal_milestone',
    priority: 'medium',
    recipient: '2',
    sender: 'system',
    relatedEntity: 'g1',
    relatedEntityType: 'goal',
    isRead: false,
    data: {
      goalId: 'g1',
      progress: 20.6
    },
    isActive: true,
    createdAt: '2024-02-16T14:30:00.000Z',
    updatedAt: '2024-02-16T14:30:00.000Z'
  },
  {
    _id: 'n2',
    title: 'Nova Proposta Criada',
    message: 'Maria Vendedora criou uma nova proposta: PROP-2024-002',
    type: 'info',
    priority: 'low',
    recipient: '1',
    sender: '3',
    relatedEntity: 'pr2',
    relatedEntityType: 'proposal',
    isRead: false,
    data: {
      proposalId: 'pr2',
      proposalNumber: 'PROP-2024-002'
    },
    isActive: true,
    createdAt: '2024-02-20T10:05:00.000Z',
    updatedAt: '2024-02-20T10:05:00.000Z'
  }
];

// Avisos de demonstração
let notices = [
  {
    _id: 'no1',
    title: 'Bem-vindo à Versão Demo!',
    content: 'Esta é uma versão de demonstração do sistema SellOne. Os dados exibidos são fictícios e servem apenas para exemplificar as funcionalidades.',
    imageUrl: '',
    priority: 'high',
    isActive: true,
    expiresAt: '2024-12-31T23:59:59.000Z',
    createdBy: users[0],
    targetRoles: ['all'],
    createdAt: '2024-01-01T10:00:00.000Z',
    updatedAt: '2024-01-01T10:00:00.000Z'
  },
  {
    _id: 'no2',
    title: 'Novos Recursos Disponíveis',
    content: 'Explore as funcionalidades de IA, dashboard de análise e gestão de metas!',
    imageUrl: '',
    priority: 'medium',
    isActive: true,
    expiresAt: '2024-06-30T23:59:59.000Z',
    createdBy: users[0],
    targetRoles: ['admin', 'vendedor'],
    createdAt: '2024-02-01T10:00:00.000Z',
    updatedAt: '2024-02-01T10:00:00.000Z'
  }
];

// ===============================================
// ROTAS DA API - VERSÃO DEMO
// ===============================================

// Rota principal
app.get('/api', (req, res) => {
  res.json({
    message: 'Bem-vindo ao SellOne API - VERSÃO DEMO',
    version: '1.0.0-demo',
    status: 'online',
    demo: true,
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'SellOne API - VERSÃO DEMO',
    version: '1.0.0-demo',
    demo: true,
    endpoints: {
      api: '/api',
      users: '/api/users',
      clients: '/api/clients',
      distributors: '/api/distributors',
      products: '/api/products',
      proposals: '/api/proposals',
      goals: '/api/goals',
      events: '/api/events',
      notifications: '/api/notifications',
      notices: '/api/notices'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API Demo funcionando', demo: true });
});

// ===== AUTENTICAÇÃO =====
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;
  
  // Login simplificado para demo - aceita qualquer senha
  const user = users.find(u => u.email === email);
  
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Email ou senha incorretos'
    });
  }

  const token = 'demo_token_' + user._id + '_' + Date.now();
  
  res.json({
    success: true,
    message: 'Login realizado com sucesso',
    data: {
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        isActive: user.isActive,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      },
      token: token
    }
  });
});

// ===== USUÁRIOS =====
app.get('/api/users', (req, res) => {
  const { page = 1, limit = 20, search = '', role = '' } = req.query;
  
  let filteredUsers = users.filter(u => u.isActive);
  
  if (search) {
    filteredUsers = filteredUsers.filter(u => 
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (role) {
    filteredUsers = filteredUsers.filter(u => u.role === role);
  }
  
  res.json({
    success: true,
    data: filteredUsers,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredUsers.length
    }
  });
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u._id === req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
  }
  res.json({ success: true, data: user });
});

app.post('/api/users', (req, res) => {
  const newUser = {
    _id: 'u' + Date.now(),
    ...req.body,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  users.push(newUser);
  res.json({ success: true, data: newUser, message: 'Usuário criado com sucesso' });
});

app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
  }
  users[index] = { ...users[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: users[index], message: 'Usuário atualizado' });
});

app.delete('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Usuário não encontrado' });
  }
  users.splice(index, 1);
  res.json({ success: true, message: 'Usuário deletado' });
});

// ===== CLIENTES =====
app.get('/api/clients', (req, res) => {
  const { page = 1, limit = 10, search = '', uf = '', classificacao = '' } = req.query;
  
  let filteredClients = [...clients];
  
  if (search) {
    filteredClients = filteredClients.filter(c =>
      c.razaoSocial.toLowerCase().includes(search.toLowerCase()) ||
      c.nomeFantasia?.toLowerCase().includes(search.toLowerCase()) ||
      c.cnpj.includes(search)
    );
  }
  
  if (uf) {
    filteredClients = filteredClients.filter(c => c.endereco.uf === uf);
  }
  
  if (classificacao) {
    filteredClients = filteredClients.filter(c => c.classificacao === classificacao);
  }
  
  res.json({
    success: true,
    data: filteredClients,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredClients.length
    }
  });
});

app.get('/api/clients/:id', (req, res) => {
  const client = clients.find(c => c._id === req.params.id);
  if (!client) {
    return res.status(404).json({ success: false, message: 'Cliente não encontrado' });
  }
  res.json({ success: true, data: client });
});

app.post('/api/clients', (req, res) => {
  const newClient = {
    _id: 'c' + Date.now(),
    ...req.body,
    isActive: true,
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  clients.push(newClient);
  res.json({ success: true, data: newClient, message: 'Cliente criado com sucesso' });
});

app.put('/api/clients/:id', (req, res) => {
  const index = clients.findIndex(c => c._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Cliente não encontrado' });
  }
  clients[index] = { ...clients[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: clients[index], message: 'Cliente atualizado' });
});

app.delete('/api/clients/:id', (req, res) => {
  const index = clients.findIndex(c => c._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Cliente não encontrado' });
  }
  clients.splice(index, 1);
  res.json({ success: true, message: 'Cliente deletado' });
});

// ===== DISTRIBUIDORES =====
app.get('/api/distributors', (req, res) => {
  const { page = 1, limit = 10, search = '' } = req.query;
  
  let filteredDist = [...distributors];
  
  if (search) {
    filteredDist = filteredDist.filter(d =>
      d.razaoSocial?.toLowerCase().includes(search.toLowerCase()) ||
      d.apelido?.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    data: filteredDist,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredDist.length
    }
  });
});

app.get('/api/distributors/:id', (req, res) => {
  const dist = distributors.find(d => d._id === req.params.id);
  if (!dist) {
    return res.status(404).json({ success: false, message: 'Distribuidor não encontrado' });
  }
  res.json({ success: true, data: dist });
});

app.post('/api/distributors', (req, res) => {
  const newDist = {
    _id: 'd' + Date.now(),
    ...req.body,
    isActive: true,
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  distributors.push(newDist);
  res.json({ success: true, data: newDist, message: 'Distribuidor criado' });
});

app.put('/api/distributors/:id', (req, res) => {
  const index = distributors.findIndex(d => d._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Distribuidor não encontrado' });
  }
  distributors[index] = { ...distributors[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: distributors[index], message: 'Distribuidor atualizado' });
});

app.delete('/api/distributors/:id', (req, res) => {
  const index = distributors.findIndex(d => d._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Distribuidor não encontrado' });
  }
  distributors.splice(index, 1);
  res.json({ success: true, message: 'Distribuidor deletado' });
});

// ===== PRODUTOS =====
app.get('/api/products', (req, res) => {
  const { page = 1, limit = 10, search = '', category = '' } = req.query;
  
  let filteredProducts = [...products];
  
  if (search) {
    filteredProducts = filteredProducts.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  res.json({
    success: true,
    data: filteredProducts,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredProducts.length
    }
  });
});

app.get('/api/products/categories/list', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ success: true, data: categories });
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: 'Produto não encontrado' });
  }
  res.json({ success: true, data: product });
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    _id: 'p' + Date.now(),
    ...req.body,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  products.push(newProduct);
  res.json({ success: true, data: newProduct, message: 'Produto criado' });
});

app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Produto não encontrado' });
  }
  products[index] = { ...products[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: products[index], message: 'Produto atualizado' });
});

app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Produto não encontrado' });
  }
  products.splice(index, 1);
  res.json({ success: true, message: 'Produto deletado' });
});

// ===== PROPOSTAS =====
app.get('/api/proposals', (req, res) => {
  const { page = 1, limit = 10, status = '', search = '' } = req.query;
  
  let filteredProposals = [...proposals];
  
  if (status) {
    filteredProposals = filteredProposals.filter(p => p.status === status);
  }
  
  if (search) {
    filteredProposals = filteredProposals.filter(p =>
      p.proposalNumber.toLowerCase().includes(search.toLowerCase()) ||
      p.client.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  
  res.json({
    success: true,
    data: filteredProposals,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredProposals.length
    }
  });
});

app.get('/api/proposals/stats/summary', (req, res) => {
  const stats = {
    totalProposals: proposals.length,
    negociacaoProposals: proposals.filter(p => p.status === 'negociacao').length,
    vendaFechadaProposals: proposals.filter(p => p.status === 'venda_fechada').length,
    vendaPerdidaProposals: proposals.filter(p => p.status === 'venda_perdida').length,
    expiradaProposals: proposals.filter(p => p.status === 'expirada').length
  };
  
  res.json({ success: true, data: stats });
});

app.get('/api/proposals/dashboard/stats', (req, res) => {
  const proposalStats = {
    totalProposals: proposals.length,
    negociacaoProposals: proposals.filter(p => p.status === 'negociacao').length,
    vendaFechadaProposals: proposals.filter(p => p.status === 'venda_fechada').length,
    vendaPerdidaProposals: proposals.filter(p => p.status === 'venda_perdida').length,
    expiradaProposals: proposals.filter(p => p.status === 'expirada').length
  };
  
  const closedProposals = proposals.filter(p => p.status === 'venda_fechada');
  const totalRevenue = closedProposals.reduce((sum, p) => sum + p.total, 0);
  const totalSales = closedProposals.length;
  const averageSale = totalSales > 0 ? totalRevenue / totalSales : 0;
  
  const salesStats = {
    totalRevenue,
    totalSales,
    averageSale
  };
  
  res.json({ success: true, data: { proposalStats, salesStats } });
});

app.get('/api/proposals/dashboard/sales', (req, res) => {
  const closedProposals = proposals.filter(p => p.status === 'venda_fechada');
  
  const salesStats = {
    totalRevenue: closedProposals.reduce((sum, p) => sum + p.total, 0),
    totalSales: closedProposals.length,
    averageSale: closedProposals.length > 0 ? 
      closedProposals.reduce((sum, p) => sum + p.total, 0) / closedProposals.length : 0,
    totalItems: closedProposals.reduce((sum, p) => sum + p.items.reduce((s, i) => s + i.quantity, 0), 0)
  };
  
  res.json({ success: true, data: { salesStats, topProducts: [], monthlyData: [] } });
});

app.get('/api/proposals/vendedor/:vendedorId', (req, res) => {
  const vendedorProposals = proposals.filter(p => p.seller._id === req.params.vendedorId);
  
  const stats = {
    totalProposals: vendedorProposals.length,
    negociacaoProposals: vendedorProposals.filter(p => p.status === 'negociacao').length,
    vendaFechadaProposals: vendedorProposals.filter(p => p.status === 'venda_fechada').length,
    vendaPerdidaProposals: vendedorProposals.filter(p => p.status === 'venda_perdida').length,
    expiradaProposals: vendedorProposals.filter(p => p.status === 'expirada').length,
    totalRevenue: vendedorProposals
      .filter(p => p.status === 'venda_fechada')
      .reduce((sum, p) => sum + p.total, 0)
  };
  
  res.json({
    success: true,
    data: vendedorProposals,
    stats,
    pagination: { current: 1, pages: 1, total: vendedorProposals.length }
  });
});

app.get('/api/proposals/:id', (req, res) => {
  const proposal = proposals.find(p => p._id === req.params.id);
  if (!proposal) {
    return res.status(404).json({ success: false, message: 'Proposta não encontrada' });
  }
  res.json({ success: true, data: proposal });
});

app.post('/api/proposals', (req, res) => {
  const newProposal = {
    _id: 'pr' + Date.now(),
    proposalNumber: 'PROP-2024-' + String(proposals.length + 1).padStart(3, '0'),
    ...req.body,
    status: req.body.status || 'negociacao',
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  proposals.push(newProposal);
  res.json({ success: true, data: newProposal, message: 'Proposta criada' });
});

app.put('/api/proposals/:id', (req, res) => {
  const index = proposals.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Proposta não encontrada' });
  }
  proposals[index] = { ...proposals[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: proposals[index], message: 'Proposta atualizada' });
});

app.put('/api/proposals/:id/edit', (req, res) => {
  const index = proposals.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Proposta não encontrada' });
  }
  proposals[index] = { ...proposals[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: proposals[index], message: 'Proposta editada' });
});

app.delete('/api/proposals/:id', (req, res) => {
  const index = proposals.findIndex(p => p._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Proposta não encontrada' });
  }
  proposals.splice(index, 1);
  res.json({ success: true, message: 'Proposta deletada' });
});

// ===== METAS =====
app.get('/api/goals', (req, res) => {
  const { page = 1, limit = 50, assignedTo = '' } = req.query;
  
  let filteredGoals = [...goals];
  
  if (assignedTo) {
    filteredGoals = filteredGoals.filter(g => g.assignedTo === assignedTo);
  }
  
  res.json({
    success: true,
    data: filteredGoals,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredGoals.length
    }
  });
});

app.get('/api/goals/:id', (req, res) => {
  const goal = goals.find(g => g._id === req.params.id);
  if (!goal) {
    return res.status(404).json({ success: false, message: 'Meta não encontrada' });
  }
  res.json({ success: true, data: goal });
});

app.post('/api/goals', (req, res) => {
  const newGoal = {
    _id: 'g' + Date.now(),
    ...req.body,
    currentValue: 0,
    status: 'active',
    progress: {
      percentage: 0,
      lastUpdated: new Date().toISOString(),
      milestones: [],
      countedProposals: []
    },
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  goals.push(newGoal);
  res.json({ success: true, data: newGoal, message: 'Meta criada' });
});

app.put('/api/goals/:id', (req, res) => {
  const index = goals.findIndex(g => g._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Meta não encontrada' });
  }
  goals[index] = { ...goals[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: goals[index], message: 'Meta atualizada' });
});

app.delete('/api/goals/:id', (req, res) => {
  const index = goals.findIndex(g => g._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Meta não encontrada' });
  }
  goals.splice(index, 1);
  res.json({ success: true, message: 'Meta deletada' });
});

app.post('/api/goals/recalculate', (req, res) => {
  res.json({
    success: true,
    message: 'Recálculo concluído (versão demo)',
    data: []
  });
});

// ===== EVENTOS =====
app.get('/api/events', (req, res) => {
  const { page = 1, limit = 100 } = req.query;
  
  res.json({
    success: true,
    data: events,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: events.length
    }
  });
});

app.get('/api/events/:id', (req, res) => {
  const event = events.find(e => e._id === req.params.id);
  if (!event) {
    return res.status(404).json({ success: false, message: 'Evento não encontrado' });
  }
  res.json({ success: true, data: event });
});

app.post('/api/events', (req, res) => {
  const newEvent = {
    _id: 'e' + Date.now(),
    ...req.body,
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  events.push(newEvent);
  res.json({ success: true, data: newEvent, message: 'Evento criado' });
});

app.put('/api/events/:id', (req, res) => {
  const index = events.findIndex(e => e._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Evento não encontrado' });
  }
  events[index] = { ...events[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: events[index], message: 'Evento atualizado' });
});

app.patch('/api/events/:id/status', (req, res) => {
  const index = events.findIndex(e => e._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Evento não encontrado' });
  }
  events[index].status = req.body.status;
  events[index].updatedAt = new Date().toISOString();
  res.json({ success: true, data: events[index], message: 'Status atualizado' });
});

app.delete('/api/events/:id', (req, res) => {
  const index = events.findIndex(e => e._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Evento não encontrado' });
  }
  events.splice(index, 1);
  res.json({ success: true, message: 'Evento deletado' });
});

// ===== NOTIFICAÇÕES =====
app.get('/api/notifications', (req, res) => {
  const { page = 1, limit = 20, unreadOnly = 'false' } = req.query;
  
  let filteredNotifications = [...notifications];
  
  if (unreadOnly === 'true') {
    filteredNotifications = filteredNotifications.filter(n => !n.isRead);
  }
  
  res.json({
    success: true,
    data: filteredNotifications,
    pagination: {
      current: parseInt(page),
      pages: 1,
      total: filteredNotifications.length
    }
  });
});

app.get('/api/notifications/unread-count', (req, res) => {
  const count = notifications.filter(n => !n.isRead).length;
  res.json({ success: true, data: { count } });
});

app.patch('/api/notifications/:id/read', (req, res) => {
  const index = notifications.findIndex(n => n._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Notificação não encontrada' });
  }
  notifications[index].isRead = true;
  notifications[index].readAt = new Date().toISOString();
  res.json({ success: true, data: notifications[index] });
});

app.patch('/api/notifications/read-all', (req, res) => {
  notifications.forEach(n => {
    n.isRead = true;
    n.readAt = new Date().toISOString();
  });
  res.json({ success: true, message: 'Todas as notificações foram marcadas como lidas' });
});

app.delete('/api/notifications/:id', (req, res) => {
  const index = notifications.findIndex(n => n._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Notificação não encontrada' });
  }
  notifications.splice(index, 1);
  res.json({ success: true, message: 'Notificação deletada' });
});

// ===== AVISOS =====
app.get('/api/notices', (req, res) => {
  res.json({ success: true, data: notices });
});

app.post('/api/notices', (req, res) => {
  const newNotice = {
    _id: 'no' + Date.now(),
    ...req.body,
    isActive: true,
    createdBy: users[0],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  notices.push(newNotice);
  res.json({ success: true, data: newNotice, message: 'Aviso criado' });
});

app.put('/api/notices/:id', (req, res) => {
  const index = notices.findIndex(n => n._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Aviso não encontrado' });
  }
  notices[index] = { ...notices[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json({ success: true, data: notices[index], message: 'Aviso atualizado' });
});

app.delete('/api/notices/:id', (req, res) => {
  const index = notices.findIndex(n => n._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Aviso não encontrado' });
  }
  notices.splice(index, 1);
  res.json({ success: true, message: 'Aviso deletado' });
});

// ===== ROTAS DE IA (SIMPLIFICADAS) =====
app.get('/api/ai/dashboard', (req, res) => {
  res.json({
    success: true,
    data: {
      insights: [],
      anomalies: [],
      predictions: []
    }
  });
});

app.post('/api/ai/recommendations', (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

// ===== LISTA DE PREÇOS (SIMPLIFICADA) =====
app.get('/api/price-list', (req, res) => {
  res.json({
    success: true,
    data: [],
    pagination: { current: 1, pages: 1, total: 0 }
  });
});

// Middleware para rotas não encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Rota não encontrada',
    path: req.originalUrl,
    demo: true
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log('');
    console.log('='.repeat(60));
    console.log('🎭 SELLONE - VERSÃO DEMO');
    console.log('='.repeat(60));
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`🌐 URL: http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
    console.log('');
    console.log('👥 Usuários de teste:');
    console.log('   • admin@demo.com (Admin)');
    console.log('   • joao@demo.com (Vendedor)');
    console.log('   • maria@demo.com (Vendedora)');
    console.log('   Senha: qualquer uma (modo demo)');
    console.log('');
    console.log('⚠️  ATENÇÃO: Esta é uma versão DEMO');
    console.log('   • Dados fictícios armazenados em memória');
    console.log('   • Sem conexão com MongoDB');
    console.log('   • Dados resetam ao reiniciar o servidor');
    console.log('='.repeat(60));
    console.log('');
  });
}

module.exports = app;


