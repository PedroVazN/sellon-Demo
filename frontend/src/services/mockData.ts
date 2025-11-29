// DADOS FICTÍCIOS PARA DEMO - SEM BACKEND
// Todos os dados estão em memória no próprio frontend

import { User, Client, Distributor, Product, Proposal, Goal, Event, Notification, Notice } from './api';

// Usuários de demonstração
export const mockUsers: User[] = [
  {
    _id: '1',
    name: 'Admin Demo',
    email: 'admin@demo.com',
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
    role: 'vendedor',
    phone: '(11) 92345-6789',
    isActive: true,
    createdAt: '2024-01-22T10:00:00.000Z',
    updatedAt: '2024-01-22T10:00:00.000Z'
  }
];

// Clientes de demonstração
export const mockClients: Client[] = [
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
    createdBy: mockUsers[0],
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
      complemento: '',
      bairro: 'Bela Vista',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    classificacao: 'REVENDA',
    isActive: true,
    createdBy: mockUsers[1],
    createdAt: '2024-02-10T10:00:00.000Z',
    updatedAt: '2024-02-10T10:00:00.000Z'
  }
];

// Distribuidores de demonstração
export const mockDistributors: Distributor[] = [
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
      complemento: '',
      bairro: 'Distrito Industrial',
      cidade: 'Guarulhos',
      uf: 'SP'
    },
    isActive: true,
    createdBy: mockUsers[0],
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
      complemento: '',
      bairro: 'Centro',
      cidade: 'São Paulo',
      uf: 'SP'
    },
    isActive: true,
    createdBy: mockUsers[0],
    createdAt: '2024-01-28T10:00:00.000Z',
    updatedAt: '2024-01-28T10:00:00.000Z'
  }
];

// Produtos de demonstração
export const mockProducts: Product[] = [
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
export const mockProposals: Proposal[] = [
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
        quantity: 150,
        unitPrice: 450,
        discount: 5000,
        total: 62500
      },
      {
        product: {
          _id: 'p2',
          name: 'Switch Gigabit 24 Portas',
          description: 'Switch gerenciável 24 portas Gigabit Ethernet',
          category: 'Redes'
        },
        quantity: 50,
        unitPrice: 1200,
        discount: 2000,
        total: 58000
      }
    ],
    subtotal: 127500,
    discount: 7000,
    total: 120500,
    paymentCondition: '30/60 dias',
    observations: 'Grande pedido - projeto de expansão de rede corporativa',
    status: 'venda_fechada',
    validUntil: '2024-12-31T23:59:59.000Z',
    createdBy: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com',
      role: 'vendedor',
      phone: '(11) 91234-5678',
      isActive: true,
      createdAt: '2024-01-20T10:00:00.000Z',
      updatedAt: '2024-01-20T10:00:00.000Z'
    },
    createdAt: '2024-11-15T10:00:00.000Z',
    updatedAt: '2024-11-16T14:30:00.000Z'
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
        quantity: 180,
        unitPrice: 850,
        discount: 8000,
        total: 145000
      }
    ],
    subtotal: 153000,
    discount: 8000,
    total: 145000,
    paymentCondition: 'À vista com 3% desconto',
    observations: 'Grande projeto de segurança - 15 unidades comerciais',
    status: 'negociacao',
    validUntil: '2024-12-15T23:59:59.000Z',
    createdBy: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com',
      role: 'vendedor',
      phone: '(11) 92345-6789',
      isActive: true,
      createdAt: '2024-01-22T10:00:00.000Z',
      updatedAt: '2024-01-22T10:00:00.000Z'
    },
    createdAt: '2024-11-20T10:00:00.000Z',
    updatedAt: '2024-11-20T10:00:00.000Z'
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
        quantity: 80,
        unitPrice: 320,
        discount: 1500,
        total: 24100
      }
    ],
    subtotal: 25600,
    discount: 1500,
    total: 24100,
    paymentCondition: '30 dias',
    status: 'venda_perdida',
    lossReason: 'preco_concorrente',
    lossDescription: 'Concorrente ofereceu preço 10% menor',
    lossDate: '2024-02-25T10:00:00.000Z',
    validUntil: '2024-12-20T23:59:59.000Z',
    createdBy: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com',
      role: 'vendedor',
      phone: '(11) 91234-5678',
      isActive: true,
      createdAt: '2024-01-20T10:00:00.000Z',
      updatedAt: '2024-01-20T10:00:00.000Z'
    },
    createdAt: '2024-11-18T10:00:00.000Z',
    updatedAt: '2024-11-25T10:00:00.000Z'
  },
  {
    _id: 'pr4',
    proposalNumber: 'PROP-2024-004',
    client: {
      name: 'Roberto Costa',
      email: 'roberto@networks.com',
      phone: '(11) 5555-1234',
      company: 'Global Networks Inc'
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
          _id: 'p1',
          name: 'Roteador WiFi 6 Pro',
          description: 'Roteador de alta performance com WiFi 6',
          category: 'Redes'
        },
        quantity: 220,
        unitPrice: 450,
        discount: 12000,
        total: 87000
      },
      {
        product: {
          _id: 'p3',
          name: 'Câmera IP 4K',
          description: 'Câmera de segurança IP com resolução 4K',
          category: 'Segurança'
        },
        quantity: 140,
        unitPrice: 850,
        discount: 5000,
        total: 114000
      }
    ],
    subtotal: 218000,
    discount: 17000,
    total: 201000,
    paymentCondition: '30/60/90 dias',
    observations: 'Projeto de infraestrutura completa - alta prioridade',
    status: 'venda_fechada',
    validUntil: '2024-12-30T23:59:59.000Z',
    createdBy: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com',
      role: 'vendedor',
      phone: '(11) 91234-5678',
      isActive: true,
      createdAt: '2024-01-20T10:00:00.000Z',
      updatedAt: '2024-01-20T10:00:00.000Z'
    },
    createdAt: '2024-11-05T10:00:00.000Z',
    updatedAt: '2024-11-10T16:20:00.000Z'
  },
  {
    _id: 'pr5',
    proposalNumber: 'PROP-2024-005',
    client: {
      name: 'Fernanda Lima',
      email: 'fernanda@conecta.com',
      phone: '(21) 98888-7777',
      company: 'Conecta Telecomunicações'
    },
    seller: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com'
    },
    distributor: {
      _id: 'd1',
      apelido: 'DistFast',
      razaoSocial: 'Distribuidora Fast LTDA'
    },
    items: [
      {
        product: {
          _id: 'p1',
          name: 'Roteador WiFi 6 Pro',
          description: 'Roteador de alta performance com WiFi 6',
          category: 'Redes'
        },
        quantity: 50,
        unitPrice: 450,
        discount: 2000,
        total: 20500
      }
    ],
    subtotal: 22500,
    discount: 2000,
    total: 20500,
    paymentCondition: '30 dias',
    observations: 'Projeto piloto - possível expansão',
    status: 'negociacao',
    validUntil: '2024-12-30T23:59:59.000Z',
    createdBy: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com',
      role: 'vendedor',
      phone: '(11) 92345-6789',
      isActive: true,
      createdAt: '2024-01-22T10:00:00.000Z',
      updatedAt: '2024-01-22T10:00:00.000Z'
    },
    createdAt: '2024-11-15T10:00:00.000Z',
    updatedAt: '2024-11-15T10:00:00.000Z'
  },
  {
    _id: 'pr6',
    proposalNumber: 'PROP-2024-006',
    client: {
      name: 'Paulo Santos',
      email: 'paulo@megacorp.com',
      phone: '(11) 97777-6666',
      company: 'MegaCorp Brasil'
    },
    seller: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com'
    },
    distributor: {
      _id: 'd2',
      apelido: 'MegaDist',
      razaoSocial: 'Mega Distribuidora S.A.'
    },
    items: [
      {
        product: {
          _id: 'p2',
          name: 'Switch Gigabit 24 Portas',
          description: 'Switch gerenciável 24 portas Gigabit Ethernet',
          category: 'Redes'
        },
        quantity: 30,
        unitPrice: 1200,
        discount: 3000,
        total: 33000
      },
      {
        product: {
          _id: 'p4',
          name: 'Access Point AC1750',
          description: 'Ponto de acesso wireless AC1750 dual band',
          category: 'Redes'
        },
        quantity: 60,
        unitPrice: 320,
        discount: 1000,
        total: 18200
      }
    ],
    subtotal: 55200,
    discount: 4000,
    total: 51200,
    paymentCondition: 'À vista com 5% desconto',
    observations: 'Urgente - prazo curto de entrega',
    status: 'negociacao',
    validUntil: '2024-12-10T23:59:59.000Z',
    createdBy: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com',
      role: 'vendedor',
      phone: '(11) 91234-5678',
      isActive: true,
      createdAt: '2024-01-20T10:00:00.000Z',
      updatedAt: '2024-01-20T10:00:00.000Z'
    },
    createdAt: '2024-11-20T10:00:00.000Z',
    updatedAt: '2024-11-20T10:00:00.000Z'
  },
  {
    _id: 'pr7',
    proposalNumber: 'PROP-2024-007',
    client: {
      name: 'Sandra Costa',
      email: 'sandra@ultranet.com',
      phone: '(21) 96666-5555',
      company: 'UltraNet Provedor'
    },
    seller: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com'
    },
    distributor: {
      _id: 'd1',
      apelido: 'DistFast',
      razaoSocial: 'Distribuidora Fast LTDA'
    },
    items: [
      {
        product: {
          _id: 'p3',
          name: 'Câmera IP 4K',
          description: 'Câmera de segurança IP com resolução 4K',
          category: 'Segurança'
        },
        quantity: 100,
        unitPrice: 850,
        discount: 8000,
        total: 77000
      }
    ],
    subtotal: 85000,
    discount: 8000,
    total: 77000,
    paymentCondition: '30/60 dias',
    observations: 'Cliente VIP - atendimento prioritário',
    status: 'venda_fechada',
    validUntil: '2024-12-15T23:59:59.000Z',
    createdBy: {
      _id: '3',
      name: 'Maria Vendedora',
      email: 'maria@demo.com',
      role: 'vendedor',
      phone: '(11) 92345-6789',
      isActive: true,
      createdAt: '2024-01-22T10:00:00.000Z',
      updatedAt: '2024-01-22T10:00:00.000Z'
    },
    createdAt: '2024-11-25T10:00:00.000Z',
    updatedAt: '2024-11-28T15:45:00.000Z'
  },
  {
    _id: 'pr8',
    proposalNumber: 'PROP-2024-008',
    client: {
      name: 'Ricardo Mendes',
      email: 'ricardo@fibernet.com',
      phone: '(11) 95555-4444',
      company: 'FiberNet Telecom'
    },
    seller: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com'
    },
    distributor: {
      _id: 'd2',
      apelido: 'MegaDist',
      razaoSocial: 'Mega Distribuidora S.A.'
    },
    items: [
      {
        product: {
          _id: 'p1',
          name: 'Roteador WiFi 6 Pro',
          description: 'Roteador de alta performance com WiFi 6',
          category: 'Redes'
        },
        quantity: 200,
        unitPrice: 450,
        discount: 10000,
        total: 80000
      }
    ],
    subtotal: 90000,
    discount: 10000,
    total: 80000,
    paymentCondition: '45 dias',
    status: 'negociacao',
    validUntil: '2024-12-25T23:59:59.000Z',
    createdBy: {
      _id: '2',
      name: 'João Vendedor',
      email: 'joao@demo.com',
      role: 'vendedor',
      phone: '(11) 91234-5678',
      isActive: true,
      createdAt: '2024-01-20T10:00:00.000Z',
      updatedAt: '2024-01-20T10:00:00.000Z'
    },
    createdAt: '2024-11-28T10:00:00.000Z',
    updatedAt: '2024-11-28T10:00:00.000Z'
  }
];

// Metas de demonstração
export const mockGoals: Goal[] = [
  {
    _id: 'g1',
    title: 'Meta de Vendas Mensal - João',
    description: 'Alcançar R$ 350.000 em vendas fechadas',
    type: 'monthly',
    category: 'sales',
    targetValue: 350000,
    currentValue: 321500,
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
    createdBy: mockUsers[0],
    progress: {
      percentage: 91.9,
      lastUpdated: '2024-03-10T16:20:00.000Z',
      milestones: [
        {
          date: '2024-02-16',
          value: 120500,
          description: 'Venda fechada: PROP-2024-001 - Grande projeto de rede'
        },
        {
          date: '2024-03-10',
          value: 321500,
          description: 'Venda fechada: PROP-2024-004 - Infraestrutura completa'
        }
      ]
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
    description: 'Alcançar R$ 300.000 em vendas fechadas',
    type: 'monthly',
    category: 'sales',
    targetValue: 300000,
    currentValue: 145000,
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
    createdBy: mockUsers[0],
    progress: {
      percentage: 48.3,
      lastUpdated: '2024-02-20T10:00:00.000Z',
      milestones: [
        {
          date: '2024-02-20',
          value: 145000,
          description: 'Em negociação: PROP-2024-002 - Projeto segurança (alta probabilidade)'
        }
      ]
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

// Eventos de demonstração
export const mockEvents: Event[] = [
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
    createdBy: mockUsers[1],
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
    createdBy: mockUsers[2],
    createdAt: '2024-02-21T10:00:00.000Z',
    updatedAt: '2024-02-21T10:00:00.000Z'
  }
];

// Notificações de demonstração
export const mockNotifications: Notification[] = [
  {
    _id: 'n1',
    title: '🎯 Meta Quase Batida!',
    message: 'Parabéns! Sua meta de vendas está em 91.9% - faltam apenas R$ 28.500 para bater a meta mensal!',
    type: 'goal_milestone',
    priority: 'high',
    recipient: '2',
    sender: 'system',
    relatedEntity: 'g1',
    relatedEntityType: 'goal',
    isRead: false,
    data: {
      goalId: 'g1',
      progress: 91.9,
      remaining: 28500
    },
    isActive: true,
    createdAt: '2024-03-10T16:30:00.000Z',
    updatedAt: '2024-03-10T16:30:00.000Z'
  },
  {
    _id: 'n2',
    title: '💰 Grande Proposta Criada',
    message: 'Maria Vendedora criou proposta PROP-2024-002 no valor de R$ 145.000 - Alta prioridade!',
    type: 'info',
    priority: 'high',
    recipient: '1',
    sender: '3',
    relatedEntity: 'pr2',
    relatedEntityType: 'proposal',
    isRead: false,
    data: {
      proposalId: 'pr2',
      proposalNumber: 'PROP-2024-002',
      value: 145000
    },
    isActive: true,
    createdAt: '2024-02-20T10:05:00.000Z',
    updatedAt: '2024-02-20T10:05:00.000Z'
  },
  {
    _id: 'n3',
    title: '🎉 Venda Fechada!',
    message: 'João Vendedor fechou venda de R$ 201.000 - PROP-2024-004',
    type: 'info',
    priority: 'high',
    recipient: '1',
    sender: '2',
    relatedEntity: 'pr4',
    relatedEntityType: 'proposal',
    isRead: false,
    data: {
      proposalId: 'pr4',
      proposalNumber: 'PROP-2024-004',
      value: 201000
    },
    isActive: true,
    createdAt: '2024-03-10T16:25:00.000Z',
    updatedAt: '2024-03-10T16:25:00.000Z'
  }
];

// Avisos de demonstração
export const mockNotices: Notice[] = [
  {
    _id: 'no1',
    title: '🎭 Bem-vindo à Versão Demo!',
    content: 'Esta é uma versão de demonstração do sistema SellOne com dados fictícios em grande volume (vendas de R$ 100k a R$ 700k). Funciona SEM BACKEND - todos os dados estão em memória no navegador. Explore os dashboards, crie propostas, gerencie metas e veja os gráficos em ação!',
    imageUrl: '',
    priority: 'high',
    isActive: true,
    expiresAt: '2024-12-31T23:59:59.000Z',
    createdBy: mockUsers[0],
    targetRoles: ['all'],
    createdAt: '2024-01-01T10:00:00.000Z',
    updatedAt: '2024-01-01T10:00:00.000Z'
  },
  {
    _id: 'no2',
    title: '📊 Dashboards com Dados Reais!',
    content: 'Confira os dashboards com dados fictícios robustos: R$ 5,8 milhões em vendas anuais, previsões de IA, análise de tendências e muito mais! Os gráficos mostram crescimento mensal, produtos mais vendidos e insights de machine learning. Tudo funciona offline!',
    imageUrl: '',
    priority: 'medium',
    isActive: true,
    expiresAt: '2024-06-30T23:59:59.000Z',
    createdBy: mockUsers[0],
    targetRoles: ['admin', 'vendedor'],
    createdAt: '2024-02-01T10:00:00.000Z',
    updatedAt: '2024-02-01T10:00:00.000Z'
  }
];

// Armazenamento em localStorage para persistir dados durante a sessão
const STORAGE_KEY = 'sellone_demo_data';

export const loadDataFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Erro ao carregar dados do localStorage:', error);
  }
  return null;
};

export const saveDataToStorage = (data: any) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Erro ao salvar dados no localStorage:', error);
  }
};

export const resetDataToDefaults = () => {
  localStorage.removeItem(STORAGE_KEY);
};

// Exportar dados iniciais
export const getInitialMockData = () => {
  const stored = loadDataFromStorage();
  if (stored) {
    return stored;
  }
  
  return {
    users: [...mockUsers],
    clients: [...mockClients],
    distributors: [...mockDistributors],
    products: [...mockProducts],
    proposals: [...mockProposals],
    goals: [...mockGoals],
    events: [...mockEvents],
    notifications: [...mockNotifications],
    notices: [...mockNotices]
  };
};

