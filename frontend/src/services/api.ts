// Importar dados mockados
import {
  getInitialMockData,
  saveDataToStorage,
  mockUsers
} from './mockData';

// Importar métodos mockados
import { MockApiMethods } from './apiMockMethods';

// ==========================================
// MODO DEMO - SEM BACKEND
// ==========================================
// Ative este modo para usar dados mockados sem precisar do backend
const DEMO_MODE = true; // <--- Altere para false para usar API real

// API Base URL - Usado apenas se DEMO_MODE = false
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'vendedor' | 'cliente';
  phone?: string;
  address?: {
    street?: string;  
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Notice {
  _id: string;
  title: string;
  content: string;
  imageUrl?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  isActive: boolean;
  expiresAt?: string;
  createdBy: User;
  targetRoles: ('admin' | 'vendedor' | 'all')[];
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  _id: string;
  title: string;
  description?: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  category: 'sales' | 'revenue' | 'clients' | 'proposals' | 'calls' | 'visits' | 'custom';
  targetValue: number;
  currentValue: number;
  unit: 'quantity' | 'currency' | 'percentage' | 'hours' | 'calls' | 'visits';
  period: {
    startDate: string;
    endDate: string;
    year: number;
    month?: number;
    week?: number;
    day?: number;
  };
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string;
  createdBy: User;
  progress: {
    percentage: number;
    lastUpdated: string;
    milestones: Array<{
      date: string;
      value: number;
      description: string;
    }>;
  };
  rewards?: {
    enabled: boolean;
    description?: string;
    points: number;
  };
  notifications?: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    threshold: number;
  };
  tags?: string[];
  isRecurring: boolean;
  parentGoal?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  _id: string;
  name: string;
  description: string; // Agora obrigatório
  price?: number; // Agora opcional
  cost?: number;
  category: string;
  brand?: string;
  sku?: string;
  barcode?: string;
  stock: {
    current: number;
    min: number;
    max?: number;
  };
  images?: Array<{
    url: string;
    alt: string;
  }>;
  tags?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Sale {
  _id: string;
  saleNumber: string;
  customer: User;
  seller: User;
  items: Array<{
    product: Product;
    quantity: number;
    unitPrice: number;
    discount: number;
    total: number;
  }>;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  paymentMethod: 'dinheiro' | 'cartao_credito' | 'cartao_debito' | 'pix' | 'transferencia' | 'cheque';
  paymentStatus: 'pendente' | 'pago' | 'parcial' | 'cancelado';
  status: 'rascunho' | 'finalizada' | 'cancelada' | 'devolvida';
  notes?: string;
  deliveryDate?: string;
  deliveryAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: string;
  updatedAt: string;
}


export interface ProposalStats {
  totalProposals: number;
  draftProposals: number;
  sentProposals: number;
  acceptedProposals: number;
  rejectedProposals: number;
  expiredProposals: number;
}

export interface Client {
  _id: string;
  cnpj: string;
  razaoSocial: string;
  nomeFantasia?: string;
  contato: {
    nome: string;
    email: string;
    telefone: string;
    cargo?: string;
  };
  endereco: {
    cep?: string;
    logradouro?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    cidade?: string;
    uf: string;
  };
  classificacao: 'PROVEDOR' | 'REVENDA' | 'OUTROS';
  observacoes?: string;
  isActive: boolean;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Distributor {
  _id: string;
  apelido?: string;
  razaoSocial?: string;
  cnpj?: string;
  idDistribuidor?: string;
  contato?: {
    nome: string;
    email: string;
    telefone: string;
    cargo?: string;
  };
  origem?: string;
  atendimento?: {
    horario?: string;
    dias?: string;
    observacoes?: string;
  };
  frete?: {
    tipo: 'CIF' | 'FOB' | 'TERCEIRO';
    valor?: number;
    prazo?: number;
    observacoes?: string;
  };
  pedidoMinimo?: {
    valor: number;
    observacoes?: string;
  };
  endereco?: {
    cep?: string;
    logradouro?: string;
    numero?: string;
    complemento?: string;
    bairro?: string;
    cidade?: string;
    uf?: string;
  };
  isActive: boolean;
  observacoes?: string;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
  // Propriedades para compatibilidade com estruturas antigas
  name?: string;
  email?: string;
  phone?: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zipCode?: string;
    country?: string;
  };
  contactPerson?: {
    name: string;
    position?: string;
  };
  notes?: string;
}

export interface PriceOption {
  parcelas: number;
  preco: number;
}

export interface PriceListItem {
  _id: string;
  distributor: Distributor;
  product: Product;
  pricing: {
    aVista: number;
    credito: PriceOption[];
    boleto: PriceOption[];
  };
  isActive: boolean;
  validFrom: string;
  validUntil: string;
  notes?: string;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface PriceList {
  _id: string;
  distributor: {
    _id: string;
    apelido: string;
    razaoSocial: string;
    contato: {
      nome: string;
      telefone: string;
    };
  };
  products: Array<{
    _id: string;
    product: {
      _id: string;
      name: string;
      description: string;
      category: string;
    };
    pricing: {
      aVista: number;
      credito: PriceOption[];
      boleto: PriceOption[];
    };
    isActive: boolean;
    validFrom: string;
    validUntil: string;
    notes: string;
  }>;
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ProposalItem {
  product: {
    _id: string;
    name: string;
    description?: string;
    category?: string;
    price?: number; // Agora opcional
  };
  quantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface Proposal {
  _id: string;
  proposalNumber: string;
  client: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    cnpj?: string;
    razaoSocial?: string;
  };
  seller: {
    _id: string;
    name: string;
    email: string;
  };
  distributor: {
    _id: string;
    apelido?: string;
    razaoSocial?: string;
    cnpj?: string;
  };
  items: ProposalItem[];
  subtotal: number;
  discount: number;
  total: number;
  paymentCondition: string;
  observations?: string;
  status: 'negociacao' | 'venda_fechada' | 'venda_perdida' | 'expirada';
  lossReason?: 'preco_concorrente' | 'condicao_pagamento' | 'sem_retorno' | 'credito_negado' | 'concorrencia_marca' | 'adiamento_compra' | 'cotacao_preco' | 'perca_preco' | 'perda_preco' | 'urgencia_comprou_local' | 'golpe' | 'licitacao' | 'fechado_outro_parceiro' | 'prazo_entrega' | 'qualidade_produto' | 'atendimento' | 'cliente_desistiu' | 'outro';
  lossDescription?: string;
  lossDate?: string;
  validUntil: string;
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface ProposalScoreFactor {
  score: number;
  weight: number;
  description: string;
  [key: string]: any;
}

export interface ProposalScore {
  score: number;
  percentual: number;
  level: 'alto' | 'medio' | 'baixo' | 'muito_baixo';
  action: string;
  factors: {
    sellerConversion?: ProposalScoreFactor;
    clientHistory?: ProposalScoreFactor;
    value?: ProposalScoreFactor;
    time?: ProposalScoreFactor;
    products?: ProposalScoreFactor;
    paymentCondition?: ProposalScoreFactor;
    discount?: ProposalScoreFactor;
    seasonality?: ProposalScoreFactor;
    engagement?: ProposalScoreFactor;
    patterns?: ProposalScoreFactor;
  };
  confidence?: number;
  calculatedAt?: string;
  error?: string;
  method?: string;
  algorithmVersion?: string;
  [key: string]: any;
}

export interface ProposalWithScore extends Proposal {
  aiScore: ProposalScore | null;
}

export interface Event {
  _id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  type: 'meeting' | 'call' | 'visit' | 'follow_up' | 'proposal' | 'sale' | 'other';
  priority: 'low' | 'medium' | 'high';
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  client?: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  };
  distributor?: {
    _id: string;
    apelido: string;
    razaoSocial: string;
  };
  location?: string;
  notes?: string;
  reminder?: {
    enabled: boolean;
    minutes: number;
  };
  createdBy: User;
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  _id: string;
  title: string;
  description?: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  category: 'sales' | 'revenue' | 'clients' | 'proposals' | 'calls' | 'visits' | 'custom';
  targetValue: number;
  currentValue: number;
  unit: 'quantity' | 'currency' | 'percentage' | 'hours' | 'calls' | 'visits';
  period: {
    startDate: string;
    endDate: string;
    year: number;
    month?: number;
    week?: number;
    day?: number;
  };
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string;
  createdBy: User;
  progress: {
    percentage: number;
    lastUpdated: string;
    milestones: Array<{
      date: string;
      value: number;
      description: string;
    }>;
  };
  rewards?: {
    enabled: boolean;
    description?: string;
    points: number;
  };
  notifications?: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    threshold: number;
  };
  tags?: string[];
  isRecurring: boolean;
  parentGoal?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'goal_achieved' | 'goal_milestone' | 'goal_created' | 'goal_updated' | 'goal_completed' | 'system' | 'warning' | 'info' | 'notice';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  recipient: string;
  sender: string;
  relatedEntity?: string;
  relatedEntityType?: 'goal' | 'sale' | 'proposal' | 'client' | 'distributor' | 'notice';
  isRead: boolean;
  readAt?: string;
  data: any;
  expiresAt?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Interfaces para operações de API que usam IDs em vez de objetos completos
export interface CreateGoalData {
  title: string;
  description?: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  category: 'sales' | 'revenue' | 'clients' | 'proposals' | 'calls' | 'visits' | 'custom';
  targetValue: number;
  currentValue: number;
  unit: 'quantity' | 'currency' | 'percentage' | 'hours' | 'calls' | 'visits';
  period: {
    startDate: string;
    endDate: string;
    year: number;
    month?: number;
    week?: number;
    day?: number;
  };
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string; // ID do usuário
  tags?: string[];
  isRecurring: boolean;
  parentGoal?: string;
  rewards?: {
    enabled: boolean;
    description?: string;
    points: number;
  };
  notifications?: {
    enabled: boolean;
    frequency: 'daily' | 'weekly' | 'monthly';
    threshold: number;
  };
}

export interface UpdateGoalData extends Partial<CreateGoalData> {
  assignedTo?: string; // ID do usuário
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'vendedor' | 'cliente';
  phone?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  cached?: boolean;
  cacheAge?: number;
  pagination?: {
    current: number;
    pages: number;
    total: number;
  };
}

class ApiService {
  private baseURL: string;
  private token: string | null = null;
  private mockData: any;
  private mockMethods: MockApiMethods | null = null;

  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('authToken') || localStorage.getItem('token');
    
    // Inicializar dados mockados se estiver em modo DEMO
    if (DEMO_MODE) {
      this.mockData = getInitialMockData();
      this.mockMethods = new MockApiMethods(this.mockData);
      console.log('🎭 MODO DEMO ATIVADO - Usando dados mockados sem backend');
      console.log('📊 Dados disponíveis:', {
        users: this.mockData.users.length,
        clients: this.mockData.clients.length,
        products: this.mockData.products.length,
        proposals: this.mockData.proposals.length
      });
    }
  }
  
  // Método auxiliar para simular delay de rede
  private async simulateNetworkDelay() {
    if (DEMO_MODE) {
      await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 300));
    }
  }
  
  // Método auxiliar para criar resposta mockada
  private createMockResponse<T>(data: T, pagination?: any): Promise<ApiResponse<T>> {
    return Promise.resolve({
      success: true,
      data,
      ...(pagination && { pagination })
    });
  }
  
  // Salvar dados mockados no localStorage
  private saveMockData() {
    if (DEMO_MODE && this.mockData) {
      saveDataToStorage(this.mockData);
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    
    // Sempre buscar o token mais recente
    const currentToken = this.token || localStorage.getItem('authToken') || localStorage.getItem('token');
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(currentToken && { Authorization: `Bearer ${currentToken}` }),
        ...options.headers,
      },
      ...options,
    };

    console.log('Fazendo requisição para:', url);
    console.log('Headers:', config.headers);
    console.log('Token:', currentToken);

    try {
      const response = await fetch(url, config);
      
      // Verificar se a resposta é JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        throw new Error(`Resposta não é JSON. Content-Type: ${contentType}`);
      }

      const data = await response.json();

      console.log('Resposta da API:', response.status, data);

      if (!response.ok) {
        // Se houver erros de validação, incluir detalhes
        const errorMessage = data.message || data.error || 'Erro na requisição';
        const errorDetails = data.errors ? `\nDetalhes: ${JSON.stringify(data.errors, null, 2)}` : '';
        throw new Error(errorMessage + errorDetails);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Autenticação
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    // MODO DEMO: Login simplificado sem backend
    if (DEMO_MODE) {
      await this.simulateNetworkDelay();
      
      const user = this.mockData.users.find((u: User) => u.email === credentials.email);
      
      if (!user) {
        throw new Error('Email não encontrado');
      }
      
      // No modo DEMO, qualquer senha é aceita
      const token = 'demo_token_' + user._id + '_' + Date.now();
      this.token = token;
      localStorage.setItem('authToken', token);
      localStorage.setItem('token', token);
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      return {
        success: true,
        message: 'Login realizado com sucesso (MODO DEMO)',
        data: {
          user,
          token
        }
      };
    }
    
    // Modo normal com backend
    const response = await this.request<{ user: User; token: string }>('/users/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (response.success && response.data) {
      this.token = response.data.token;
      localStorage.setItem('authToken', this.token);
      localStorage.setItem('token', this.token);
      localStorage.setItem('currentUser', JSON.stringify(response.data.user));
    }

    return response as LoginResponse;
  }

  async register(userData: RegisterRequest): Promise<ApiResponse<User>> {
    return this.request<User>('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async logout(): Promise<void> {
    this.token = null;
    localStorage.removeItem('authToken');
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  }


  // Produtos
  async getProducts(page = 1, limit = 10, search?: string, category?: string): Promise<ApiResponse<Product[]>> {
    // MODO DEMO
    if (DEMO_MODE) {
      await this.simulateNetworkDelay();
      
      let filteredProducts = [...this.mockData.products];
      
      if (search) {
        filteredProducts = filteredProducts.filter((p: Product) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      if (category) {
        filteredProducts = filteredProducts.filter((p: Product) => p.category === category);
      }
      
      return this.createMockResponse(filteredProducts, {
        current: page,
        pages: 1,
        total: filteredProducts.length
      });
    }
    
    // Modo normal com backend
    let url = `/products?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (category) url += `&category=${encodeURIComponent(category)}`;
    
    return this.request<Product[]>(url);
  }

  async getProduct(id: string): Promise<ApiResponse<Product>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProduct(id);
    return this.request<Product>(`/products/${id}`);
  }

  async createProduct(productData: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Product>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createProduct(productData);
    return this.request<Product>('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }

  async updateProduct(id: string, productData: Partial<Product>): Promise<ApiResponse<Product>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateProduct(id, productData);
    return this.request<Product>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }

  async deleteProduct(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteProduct(id);
    return this.request<void>(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  async updateProductStock(id: string, stock: { current: number; min?: number; max?: number }): Promise<ApiResponse<Product>> {
    if (DEMO_MODE && this.mockMethods) {
      const index = this.mockData.products.findIndex((p: Product) => p._id === id);
      if (index !== -1) {
        this.mockData.products[index].stock = { ...this.mockData.products[index].stock, ...stock };
        this.saveMockData();
        return this.createMockResponse(this.mockData.products[index]);
      }
      throw new Error('Produto não encontrado');
    }
    return this.request<Product>(`/products/${id}/stock`, {
      method: 'PUT',
      body: JSON.stringify(stock),
    });
  }

  async getCategories(): Promise<ApiResponse<string[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getCategories();
    return this.request<string[]>('/products/categories/list');
  }

  // Vendas
  async getSales(page = 1, limit = 10, status?: string, paymentStatus?: string): Promise<ApiResponse<Sale[]>> {
    if (DEMO_MODE && this.mockMethods) {
      // Retorna lista vazia pois não temos vendas mockadas (só propostas)
      return this.createMockResponse([], { current: page, pages: 1, total: 0 });
    }
    
    let url = `/sales?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    if (paymentStatus) url += `&paymentStatus=${paymentStatus}`;
    
    return this.request<Sale[]>(url);
  }

  async getSale(id: string): Promise<ApiResponse<Sale>> {
    if (DEMO_MODE && this.mockMethods) {
      throw new Error('Venda não encontrada (modo demo)');
    }
    return this.request<Sale>(`/sales/${id}`);
  }

  async createSale(saleData: Omit<Sale, '_id' | 'saleNumber' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Sale>> {
    return this.request<Sale>('/sales', {
      method: 'POST',
      body: JSON.stringify(saleData),
    });
  }

  async updateSaleStatus(id: string, status: string, paymentStatus?: string): Promise<ApiResponse<Sale>> {
    return this.request<Sale>(`/sales/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status, paymentStatus }),
    });
  }

  async getSalesStats(startDate?: string, endDate?: string): Promise<ApiResponse<{
    totalSales: number;
    totalRevenue: number;
    averageSale: number;
    totalItems: number;
  }>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.createMockResponse({
        totalSales: 42,
        totalRevenue: 5867500,
        averageSale: 139703,
        totalItems: 1250
      });
    }
    
    let url = '/sales/stats/summary';
    if (startDate) url += `?startDate=${startDate}`;
    if (endDate) url += `&endDate=${endDate}`;
    
    return this.request(url);
  }

  async getSalesDetailedStats(startDate?: string, endDate?: string): Promise<ApiResponse<{
    general: {
      totalSales: number;
      finalizadaSales: number;
      canceladaSales: number;
      devolvidaSales: number;
      rascunhoSales: number;
      totalRevenue: number;
      averageSale: number;
      totalItems: number;
    };
    paymentStatus: Array<{
      _id: string;
      count: number;
      totalValue: number;
    }>;
    paymentMethod: Array<{
      _id: string;
      count: number;
      totalValue: number;
    }>;
    monthly: Array<{
      _id: { year: number; month: number };
      sales: number;
      revenue: number;
    }>;
    topSellers: Array<{
      seller: {
        _id: string;
        name: string;
        email: string;
      };
      sales: number;
      revenue: number;
    }>;
  }>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.createMockResponse({
        general: {
          totalSales: 42,
          finalizadaSales: 38,
          canceladaSales: 3,
          devolvidaSales: 1,
          rascunhoSales: 0,
          totalRevenue: 5867500,
          averageSale: 139703,
          totalItems: 1250
        },
        paymentStatus: [
          { _id: 'pago', count: 35, totalValue: 5200000 },
          { _id: 'pendente', count: 7, totalValue: 667500 }
        ],
        paymentMethod: [
          { _id: 'transferencia', count: 18, totalValue: 2850000 },
          { _id: 'boleto', count: 12, totalValue: 1920000 },
          { _id: 'pix', count: 8, totalValue: 845000 },
          { _id: 'cartao_credito', count: 4, totalValue: 252500 }
        ],
        monthly: [
          { _id: { year: 2024, month: 1 }, sales: 3, revenue: 435000 },
          { _id: { year: 2024, month: 2 }, sales: 4, revenue: 618000 },
          { _id: { year: 2024, month: 3 }, sales: 5, revenue: 720000 }
        ],
        topSellers: [
          { seller: { _id: '2', name: 'João Vendedor', email: 'joao@demo.com' }, sales: 24, revenue: 3367500 },
          { seller: { _id: '3', name: 'Maria Vendedora', email: 'maria@demo.com' }, sales: 18, revenue: 2500000 }
        ]
      });
    }
    
    let url = '/sales/stats/detailed';
    if (startDate) url += `?startDate=${startDate}`;
    if (endDate) url += `&endDate=${endDate}`;
    
    return this.request(url);
  }

  // Propostas
  async getProposals(page = 1, limit = 10, status?: string, search?: string): Promise<ApiResponse<Proposal[]>> {
    // MODO DEMO
    if (DEMO_MODE) {
      await this.simulateNetworkDelay();
      
      let filteredProposals = [...this.mockData.proposals];
      
      if (status) {
        filteredProposals = filteredProposals.filter((p: Proposal) => p.status === status);
      }
      
      if (search) {
        filteredProposals = filteredProposals.filter((p: Proposal) =>
          p.proposalNumber.toLowerCase().includes(search.toLowerCase()) ||
          p.client.name.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      return this.createMockResponse(filteredProposals, {
        current: page,
        pages: 1,
        total: filteredProposals.length
      });
    }
    
    // Modo normal com backend
    let url = `/proposals?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    
    return this.request<Proposal[]>(url);
  }

  async getProposal(id: string): Promise<ApiResponse<Proposal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProposal(id);
    return this.request<Proposal>(`/proposals/${id}`);
  }

  async createProposal(proposalData: Omit<Proposal, '_id' | 'proposalNumber' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Proposal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createProposal(proposalData);
    return this.request<Proposal>('/proposals', {
      method: 'POST',
      body: JSON.stringify(proposalData),
    });
  }

  async updateProposal(id: string, proposalData: Partial<Proposal>): Promise<ApiResponse<Proposal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateProposal(id, proposalData);
    
    console.log('🔧 EDITANDO PROPOSTA - Frontend');
    console.log('ID:', id);
    console.log('Dados:', proposalData);
    console.log('Rota:', `/proposals/${id}/edit`);
    
    return this.request<Proposal>(`/proposals/${id}/edit`, {
      method: 'PUT',
      body: JSON.stringify(proposalData),
    });
  }

  async deleteProposal(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteProposal(id);
    return this.request<void>(`/proposals/${id}`, {
      method: 'DELETE',
    });
  }

  async getProposalStats(): Promise<ApiResponse<ProposalStats>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProposalStats();
    return this.request<ProposalStats>('/proposals/stats/summary');
  }

  // Clientes
  async getClients(page = 1, limit = 10, search?: string, uf?: string, classificacao?: string, isActive?: boolean): Promise<ApiResponse<Client[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getClients(page, limit, search, uf, classificacao);
    
    let url = `/clients?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (uf) url += `&uf=${uf}`;
    if (classificacao) url += `&classificacao=${classificacao}`;
    if (isActive !== undefined) url += `&isActive=${isActive}`;
    
    return this.request<Client[]>(url);
  }

  async getClient(id: string): Promise<ApiResponse<Client>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getClient(id);
    return this.request<Client>(`/clients/${id}`);
  }

  async createClient(clientData: Omit<Client, '_id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Client>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createClient(clientData);
    return this.request<Client>('/clients', {
      method: 'POST',
      body: JSON.stringify(clientData),
    });
  }

  async updateClient(id: string, clientData: Partial<Client>): Promise<ApiResponse<Client>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateClient(id, clientData);
    return this.request<Client>(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(clientData),
    });
  }

  async deleteClient(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteClient(id);
    return this.request<void>(`/clients/${id}`, {
      method: 'DELETE',
    });
  }

  async getClientStats(): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.createMockResponse({
        total: this.mockData?.clients?.length || 2,
        active: this.mockData?.clients?.filter((c: any) => c.isActive)?.length || 2,
        byClassification: {
          PROVEDOR: 1,
          REVENDA: 1,
          OUTROS: 0
        }
      });
    }
    return this.request<any>('/clients/stats/summary');
  }

  // Distribuidores
  async getDistributors(page = 1, limit = 10, search?: string, origem?: string, isActive?: boolean): Promise<ApiResponse<Distributor[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getDistributors(page, limit, search);
    
    let url = `/distributors?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (origem) url += `&origem=${origem}`;
    if (isActive !== undefined) url += `&isActive=${isActive}`;
    
    return this.request<Distributor[]>(url);
  }

  async getDistributor(id: string): Promise<ApiResponse<Distributor>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getDistributor(id);
    return this.request<Distributor>(`/distributors/${id}`);
  }

  async createDistributor(distributorData: Omit<Distributor, '_id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Distributor>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createDistributor(distributorData);
    return this.request<Distributor>('/distributors', {
      method: 'POST',
      body: JSON.stringify(distributorData),
    });
  }

  async updateDistributor(id: string, distributorData: Partial<Distributor>): Promise<ApiResponse<Distributor>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateDistributor(id, distributorData);
    return this.request<Distributor>(`/distributors/${id}`, {
      method: 'PUT',
      body: JSON.stringify(distributorData),
    });
  }

  async deleteDistributor(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteDistributor(id);
    return this.request<void>(`/distributors/${id}`, {
      method: 'DELETE',
    });
  }

  // Lista de Preços
  async getPriceList(page = 1, limit = 10, distributor?: string, product?: string, isActive?: boolean): Promise<ApiResponse<PriceList[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getPriceList();
    
    let url = `/price-list?page=${page}&limit=${limit}`;
    if (distributor) url += `&distributor=${distributor}`;
    if (product) url += `&product=${product}`;
    if (isActive !== undefined) url += `&isActive=${isActive}`;
    
    return this.request<PriceList[]>(url);
  }

  async getPriceListItems(page = 1, limit = 10, distributor?: string, product?: string, isActive?: boolean): Promise<ApiResponse<PriceListItem[]>> {
    // Buscar as listas e extrair os itens individuais
    const response = await this.getPriceList(page, limit, distributor, product, isActive);
    
    if (response.success && response.data) {
      // Flatten all products from all price lists into individual items
      const items: PriceListItem[] = [];
      response.data.forEach(priceList => {
        priceList.products.forEach(product => {
          items.push({
            _id: product._id,
            distributor: {
              _id: priceList.distributor._id,
              apelido: priceList.distributor.apelido,
              razaoSocial: priceList.distributor.razaoSocial,
              idDistribuidor: 'DIST001', // Valor padrão
              contato: {
                nome: priceList.distributor.contato.nome,
                email: 'contato@distribuidor.com', // Valor padrão
                telefone: priceList.distributor.contato.telefone,
                cargo: 'Representante'
              },
              origem: 'Sistema', // Valor padrão
              atendimento: {
                horario: '08:00 às 18:00', // Valor padrão
                dias: 'Segunda a Sexta', // Valor padrão
                observacoes: 'Atendimento padrão' // Valor padrão
              },
              frete: {
                tipo: 'CIF', // Valor padrão
                valor: 0, // Valor padrão
                prazo: 3, // Valor padrão
                observacoes: 'Frete padrão' // Valor padrão
              },
              pedidoMinimo: {
                valor: 0, // Valor padrão
                observacoes: 'Sem mínimo' // Valor padrão
              },
              endereco: {
                cep: '00000-000', // Valor padrão
                logradouro: 'N/A', // Valor padrão
                numero: 'N/A', // Valor padrão
                complemento: 'N/A', // Valor padrão
                bairro: 'N/A', // Valor padrão
                cidade: 'N/A', // Valor padrão
                uf: 'N/A' // Valor padrão
              },
              isActive: true,
              observacoes: 'Distribuidor do sistema', // Valor padrão
              createdBy: {
                _id: '1',
                name: 'Administrador',
                email: 'admin@sellone.com',
                role: 'admin',
                phone: '11999999999',
                isActive: true,
                createdAt: priceList.createdAt,
                updatedAt: priceList.updatedAt
              },
              createdAt: priceList.createdAt,
              updatedAt: priceList.updatedAt
            },
            product: {
              _id: product.product._id,
              name: product.product.name,
              description: product.product.description,
              price: 0, // Valor padrão
              cost: 0, // Valor padrão
              category: product.product.category,
              brand: 'N/A', // Valor padrão
              sku: 'N/A', // Valor padrão
              barcode: 'N/A', // Valor padrão
              stock: {
                current: 0,
                min: 0,
                max: 0
              },
              images: [],
              tags: [],
              isActive: true,
              createdAt: priceList.createdAt,
              updatedAt: priceList.updatedAt
            },
            pricing: {
              aVista: product.pricing.aVista,
              credito: product.pricing.credito || [],
              boleto: product.pricing.boleto || []
            },
            isActive: product.isActive,
            validFrom: product.validFrom,
            validUntil: product.validUntil,
            notes: product.notes,
            createdBy: {
              _id: priceList.createdBy._id,
              name: priceList.createdBy.name,
              email: priceList.createdBy.email,
              role: 'admin', // Valor padrão
              phone: '11999999999', // Valor padrão
              isActive: true, // Valor padrão
              createdAt: priceList.createdAt,
              updatedAt: priceList.updatedAt
            },
            createdAt: priceList.createdAt,
            updatedAt: priceList.updatedAt
          });
        });
      });
      
      return {
        success: true,
        data: items,
        pagination: response.pagination
      };
    }
    
    return {
      success: false,
      data: [],
      pagination: response.pagination
    };
  }

  async getPriceLists(page: number = 1, limit: number = 10): Promise<ApiResponse<PriceList[]>> {
    return this.request<PriceList[]>(`/price-list?page=${page}&limit=${limit}`);
  }

  async getPriceListItem(id: string): Promise<ApiResponse<PriceListItem>> {
    return this.request<PriceListItem>(`/price-list/${id}`);
  }

  async createPriceList(priceListData: { distributorId: string; products: any[] }): Promise<ApiResponse<any>> {
    return this.request<any>('/price-list', {
      method: 'POST',
      body: JSON.stringify(priceListData),
    });
  }

  async createPriceListItem(priceData: Omit<PriceListItem, '_id' | 'distributor' | 'product' | 'createdBy' | 'createdAt' | 'updatedAt'> & { distributor: string; product: string }): Promise<ApiResponse<PriceListItem>> {
    return this.request<PriceListItem>('/price-list', {
      method: 'POST',
      body: JSON.stringify(priceData),
    });
  }

  async updatePriceListItem(id: string, priceData: Partial<PriceListItem>): Promise<ApiResponse<PriceListItem>> {
    return this.request<PriceListItem>(`/price-list/${id}`, {
      method: 'PUT',
      body: JSON.stringify(priceData),
    });
  }

  async deletePriceListItem(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/price-list/${id}`, {
      method: 'DELETE',
    });
  }

  async deletePriceList(id: string): Promise<ApiResponse<void>> {
    return this.request<void>(`/price-list/${id}`, {
      method: 'DELETE',
    });
  }

  async updateProposalStatus(id: string, status: Proposal['status'], lossReason?: string, lossDescription?: string): Promise<ApiResponse<Proposal>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.mockMethods.updateProposal(id, { status, lossReason, lossDescription, lossDate: status === 'venda_perdida' ? new Date().toISOString() : undefined });
    }
    return this.request<Proposal>(`/proposals/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ status, lossReason, lossDescription }),
    });
  }

  // AI Score
  async getProposalScore(id: string): Promise<ApiResponse<ProposalScore>> {
    if (DEMO_MODE && this.mockMethods) {
      // Retorna um score fictício baseado no valor da proposta
      return this.createMockResponse({
        score: 78.5,
        percentual: 78.5,
        level: 'alto' as const,
        action: 'Proposta com alta chance de conversão. Continue o follow-up.',
        factors: {
          sellerConversion: { score: 85, weight: 20, description: 'Histórico do vendedor excelente' },
          clientHistory: { score: 72, weight: 15, description: 'Cliente ativo' },
          value: { score: 80, weight: 25, description: 'Valor adequado' },
          time: { score: 75, weight: 10, description: 'Timing bom' },
          products: { score: 78, weight: 15, description: 'Mix de produtos adequado' },
          paymentCondition: { score: 70, weight: 15, description: 'Condições aceitáveis' }
        },
        confidence: 0.85,
        calculatedAt: new Date().toISOString(),
        method: 'mock',
        algorithmVersion: 'demo-1.0'
      });
    }
    return this.request<ProposalScore>(`/proposals/${id}/score`, {
      method: 'POST',
    });
  }

  async getProposalsWithScores(page = 1, limit = 10, status?: string, search?: string): Promise<ApiResponse<ProposalWithScore[]>> {
    if (DEMO_MODE && this.mockMethods) {
      const proposalsResponse = await this.getProposals(page, limit, status, search);
      const proposalsWithScores = proposalsResponse.data.map((p: any) => ({
        ...p,
        aiScore: {
          score: 70 + Math.random() * 25,
          percentual: 70 + Math.random() * 25,
          level: Math.random() > 0.5 ? 'alto' : 'medio',
          action: 'Continuar acompanhamento',
          factors: {}
        }
      }));
      return this.createMockResponse(proposalsWithScores, proposalsResponse.pagination);
    }
    
    let url = `/proposals/with-scores/list?page=${page}&limit=${limit}`;
    if (status) url += `&status=${status}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    
    return this.request<ProposalWithScore[]>(url);
  }

  // AI Dashboard
  async getAIDashboard(): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getAIDashboard();
    return this.request('/ai/dashboard');
  }

  async getAIInsights(): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getAIDashboard();
    return this.request('/ai/insights');
  }

  async getAIAnomalies(): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getAIDashboard();
    return this.request('/ai/anomalies');
  }

  async getProductRecommendations(proposal?: any, selectedProducts?: any[], limit?: number): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProductRecommendations();
    return this.request('/ai/recommendations', {
      method: 'POST',
      body: JSON.stringify({ proposal, selectedProducts, limit })
    });
  }

  async getPopularProducts(limit?: number): Promise<ApiResponse<any>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProductRecommendations();
    return this.request(`/ai/recommendations/popular?limit=${limit || 10}`);
  }

  async getPriceListByDistributor(distributorId: string, page = 1, limit = 10): Promise<ApiResponse<PriceListItem[]>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.mockMethods.getPriceList();
    }
    return this.request<PriceListItem[]>(`/price-list/distributor/${distributorId}?page=${page}&limit=${limit}`);
  }

  async getProposalsDashboardSales(): Promise<ApiResponse<{
    salesStats: {
      totalRevenue: number;
      totalSales: number;
      averageSale: number;
      totalItems: number;
    };
    topProducts: Array<{
      name: string;
      sales: number;
      revenue: number;
      quantity: number;
    }>;
    monthlyData: Array<{
      month: number;
      year: number;
      revenue: number;
      sales: number;
    }>;
  }>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProposalsDashboardSales();
    return this.request(`/proposals/dashboard/sales`);
  }

  async getProposalsDashboardStats(): Promise<ApiResponse<{
    proposalStats: {
      totalProposals: number;
      negociacaoProposals: number;
      vendaFechadaProposals: number;
      vendaPerdidaProposals: number;
      expiradaProposals: number;
    };
    salesStats: {
      totalRevenue: number;
      totalSales: number;
      averageSale: number;
    };
  }>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getProposalsDashboardStats();
    return this.request(`/proposals/dashboard/stats`);
  }

  async getProposalsTopPerformers(): Promise<ApiResponse<{
    topDistributors: Array<{
      _id: string;
      apelido: string;
      razaoSocial: string;
      totalProposals: number;
      vendaFechadaProposals: number;
      totalRevenue: number;
    }>;
    topProducts: Array<{
      _id: string;
      totalQuantity: number;
      totalRevenue: number;
      proposals: number;
    }>;
    topSellers: Array<{
      _id: string;
      name: string;
      email: string;
      totalProposals: number;
      vendaFechadaProposals: number;
      totalRevenue: number;
    }>;
  }>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.createMockResponse({
        topDistributors: [
          {
            _id: 'd1',
            apelido: 'DistFast',
            razaoSocial: 'Distribuidora Fast LTDA',
            totalProposals: 3,
            vendaFechadaProposals: 2,
            totalRevenue: 321500
          },
          {
            _id: 'd2',
            apelido: 'MegaDist',
            razaoSocial: 'Mega Distribuidora S.A.',
            totalProposals: 1,
            vendaFechadaProposals: 0,
            totalRevenue: 0
          }
        ],
        topProducts: [
          {
            _id: 'p3',
            totalQuantity: 320,
            totalRevenue: 272000,
            proposals: 2
          },
          {
            _id: 'p1',
            totalQuantity: 370,
            totalRevenue: 207500,
            proposals: 2
          },
          {
            _id: 'p2',
            totalQuantity: 50,
            totalRevenue: 58000,
            proposals: 1
          }
        ],
        topSellers: [
          {
            _id: '2',
            name: 'João Vendedor',
            email: 'joao@demo.com',
            totalProposals: 3,
            vendaFechadaProposals: 2,
            totalRevenue: 321500
          },
          {
            _id: '3',
            name: 'Maria Vendedora',
            email: 'maria@demo.com',
            totalProposals: 1,
            vendaFechadaProposals: 0,
            totalRevenue: 0
          }
        ]
      });
    }
    return this.request(`/proposals/top-performers`);
  }

  async getVendedorProposals(vendedorId: string, page = 1, limit = 10, status?: string): Promise<{
    success: boolean;
    data: Proposal[];
    pagination: {
      current: number;
      pages: number;
      total: number;
    };
    stats: {
      totalProposals: number;
      negociacaoProposals: number;
      vendaFechadaProposals: number;
      vendaPerdidaProposals: number;
      expiradaProposals: number;
      totalRevenue: number;
    };
  }> {
    if (DEMO_MODE && this.mockMethods) {
      return this.mockMethods.getVendedorProposals(vendedorId, page, limit, status);
    }
    
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(status && { status })
    });
    
    const url = `${this.baseURL}/proposals/vendedor/${vendedorId}?${params}`;
    const currentToken = this.token || localStorage.getItem('authToken') || localStorage.getItem('token');
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(currentToken && { Authorization: `Bearer ${currentToken}` }),
      },
    });
    
    if (!response.ok) {
      throw new Error('Erro na requisição');
    }
    
    return response.json();
  }

  async getLossReasonsStats(): Promise<ApiResponse<{
    reason: string;
    label: string;
    count: number;
    totalValue: number;
  }[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getLossReasonsStats();
    return this.request(`/proposals/dashboard/loss-reasons`);
  }

  // Eventos do Calendário
  async getEvents(page = 1, limit = 100, search = '', startDate?: string, endDate?: string): Promise<ApiResponse<Event[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getEvents(page, limit);
    
    let url = `/events?page=${page}&limit=${limit}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (startDate) url += `&startDate=${startDate}`;
    if (endDate) url += `&endDate=${endDate}`;
    
    return this.request<Event[]>(url);
  }

  async getEvent(id: string): Promise<ApiResponse<Event>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getEvent(id);
    return this.request<Event>(`/events/${id}`);
  }

  async createEvent(eventData: Omit<Event, '_id' | 'createdBy' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Event>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createEvent(eventData);
    return this.request<Event>('/events', {
      method: 'POST',
      body: JSON.stringify(eventData),
    });
  }

  async updateEvent(id: string, eventData: Partial<Event>): Promise<ApiResponse<Event>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateEvent(id, eventData);
    return this.request<Event>(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(eventData),
    });
  }

  async deleteEvent(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteEvent(id);
    return this.request<void>(`/events/${id}`, {
      method: 'DELETE',
    });
  }

  async getEventsByDateRange(startDate: string, endDate: string): Promise<ApiResponse<Event[]>> {
    if (DEMO_MODE && this.mockMethods) {
      const filtered = this.mockData.events.filter((e: Event) => {
        const eventDate = new Date(e.startDate);
        return eventDate >= new Date(startDate) && eventDate <= new Date(endDate);
      });
      return this.createMockResponse(filtered);
    }
    return this.request<Event[]>(`/events/range?startDate=${startDate}&endDate=${endDate}`);
  }

  async getEventsByType(type: Event['type']): Promise<ApiResponse<Event[]>> {
    if (DEMO_MODE && this.mockMethods) {
      const filtered = this.mockData.events.filter((e: Event) => e.type === type);
      return this.createMockResponse(filtered);
    }
    return this.request<Event[]>(`/events/type/${type}`);
  }

  async updateEventStatus(id: string, status: Event['status']): Promise<ApiResponse<Event>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateEventStatus(id, status);
    return this.request<Event>(`/events/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }


  // ===== NOTIFICAÇÕES =====
  async getNotifications(page = 1, limit = 20, unreadOnly = false, type?: string): Promise<ApiResponse<Notification[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getNotifications(page, limit, unreadOnly);
    
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      unreadOnly: unreadOnly.toString(),
      ...(type && { type })
    });
    return this.request<Notification[]>(`/notifications?${params}`);
  }

  async getUnreadNotificationCount(): Promise<ApiResponse<{ count: number }>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getUnreadNotificationCount();
    return this.request<{ count: number }>('/notifications/unread-count');
  }

  async markNotificationAsRead(id: string): Promise<ApiResponse<Notification>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.markNotificationAsRead(id);
    return this.request<Notification>(`/notifications/${id}/read`, {
      method: 'PATCH',
    });
  }

  async markAllNotificationsAsRead(): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.markAllNotificationsAsRead();
    return this.request<void>('/notifications/read-all', {
      method: 'PATCH',
    });
  }

  async deleteNotification(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteNotification(id);
    return this.request<void>(`/notifications/${id}`, {
      method: 'DELETE',
    });
  }

  async clearAllNotifications(): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) {
      this.mockData.notifications = [];
      this.saveMockData();
      return this.createMockResponse(undefined);
    }
    return this.request<void>('/notifications/clear-all', {
      method: 'DELETE',
    });
  }

  // ===== USUÁRIOS =====
  async getUsers(page = 1, limit = 20, search = '', role = ''): Promise<ApiResponse<User[]>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.mockMethods.getUsers(page, limit, search, role);
    }
    
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(search && { search }),
      ...(role && { role })
    });
    return this.request<User[]>(`/users?${params}`);
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getUser(id);
    return this.request<User>(`/users/${id}`);
  }

  async createUser(userData: {
    name: string;
    email: string;
    password: string;
    role?: 'admin' | 'vendedor' | 'cliente';
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      zipCode?: string;
      country?: string;
    };
  }): Promise<ApiResponse<User>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createUser(userData);
    return this.request<User>('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async updateUser(id: string, userData: {
    name?: string;
    email?: string;
    phone?: string;
    address?: {
      street?: string;
      city?: string;
      state?: string;
      zipCode?: string;
      country?: string;
    };
    isActive?: boolean;
  }): Promise<ApiResponse<User>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateUser(id, userData);
    return this.request<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  async updateUserPassword(id: string, currentPassword: string, newPassword: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) {
      // No modo DEMO, apenas simula a atualização
      await new Promise(resolve => setTimeout(resolve, 500));
      return this.createMockResponse(undefined);
    }
    return this.request<void>(`/users/${id}/password`, {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  }

  async deleteUser(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteUser(id);
    return this.request<void>(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  async getUserStats(): Promise<ApiResponse<{
    total: number;
    active: number;
    inactive: number;
    byRole: {
      admin: number;
      vendedor: number;
      cliente: number;
    };
  }>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.createMockResponse({
        total: this.mockData?.users?.length || 3,
        active: this.mockData?.users?.filter((u: any) => u.isActive)?.length || 3,
        inactive: 0,
        byRole: {
          admin: 1,
          vendedor: 2,
          cliente: 0
        }
      });
    }
    return this.request('/users/stats/overview');
  }

  // Método público para requisições customizadas
  async customRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, options);
  }

  // Verificar se está autenticado
  isAuthenticated(): boolean {
    const token = this.token || localStorage.getItem('authToken') || localStorage.getItem('token');
    return !!token;
  }

  // Obter usuário atual
  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  // ===== AVISOS =====
  
  async getNotices(): Promise<ApiResponse<Notice[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getNotices();
    return this.request<Notice[]>('/notices');
  }

  async createNotice(noticeData: Partial<Notice>): Promise<ApiResponse<Notice>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createNotice(noticeData);
    return this.request<Notice>('/notices', {
      method: 'POST',
      body: JSON.stringify(noticeData),
    });
  }

  async updateNotice(id: string, noticeData: Partial<Notice>): Promise<ApiResponse<Notice>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateNotice(id, noticeData);
    return this.request<Notice>(`/notices/${id}`, {
      method: 'PUT',
      body: JSON.stringify(noticeData),
    });
  }

  async deleteNotice(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteNotice(id);
    return this.request<void>(`/notices/${id}`, {
      method: 'DELETE',
    });
  }

  // ===== METAS =====
  
  async getGoals(page: number = 1, limit: number = 50, filters?: {
    search?: string;
    type?: string;
    category?: string;
    status?: string;
    assignedTo?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<ApiResponse<Goal[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getGoals(page, limit, filters);
    
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(filters?.search && { search: filters.search }),
      ...(filters?.type && { type: filters.type }),
      ...(filters?.category && { category: filters.category }),
      ...(filters?.status && { status: filters.status }),
      ...(filters?.assignedTo && { assignedTo: filters.assignedTo }),
      ...(filters?.startDate && { startDate: filters.startDate }),
      ...(filters?.endDate && { endDate: filters.endDate }),
    });
    
    return this.request<Goal[]>(`/goals?${params.toString()}`);
  }

  async getGoal(id: string): Promise<ApiResponse<Goal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.getGoal(id);
    return this.request<Goal>(`/goals/${id}`);
  }

  async createGoal(goalData: Partial<Goal>): Promise<ApiResponse<Goal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.createGoal(goalData);
    return this.request<Goal>('/goals', {
      method: 'POST',
      body: JSON.stringify(goalData),
    });
  }

  async updateGoal(id: string, goalData: Partial<Goal>): Promise<ApiResponse<Goal>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.updateGoal(id, goalData);
    return this.request<Goal>(`/goals/${id}`, {
      method: 'PUT',
      body: JSON.stringify(goalData),
    });
  }

  async deleteGoal(id: string): Promise<ApiResponse<void>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.deleteGoal(id);
    return this.request<void>(`/goals/${id}`, {
      method: 'DELETE',
    });
  }

  async updateGoalProgress(id: string, value: number, description?: string): Promise<ApiResponse<Goal>> {
    if (DEMO_MODE && this.mockMethods) {
      const index = this.mockData.goals.findIndex((g: Goal) => g._id === id);
      if (index !== -1) {
        const goal = this.mockData.goals[index];
        goal.currentValue = value;
        goal.progress.percentage = Math.min(100, (value / goal.targetValue) * 100);
        goal.progress.lastUpdated = new Date().toISOString();
        if (description) {
          goal.progress.milestones.push({
            date: new Date().toISOString().split('T')[0],
            value,
            description
          });
        }
        this.saveMockData();
        return this.createMockResponse(goal);
      }
      throw new Error('Meta não encontrada');
    }
    return this.request<Goal>(`/goals/${id}/progress`, {
      method: 'PATCH',
      body: JSON.stringify({ value, description }),
    });
  }

  async updateGoalStatus(id: string, status: 'active' | 'completed' | 'paused' | 'cancelled'): Promise<ApiResponse<Goal>> {
    if (DEMO_MODE && this.mockMethods) {
      return this.mockMethods.updateGoal(id, { status });
    }
    return this.request<Goal>(`/goals/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Atualizar metas automaticamente quando proposta é fechada
  async updateGoalsOnProposalClose(sellerId: string, proposalValue: number): Promise<ApiResponse<void>> {
    return this.request<void>(`/goals/update-on-proposal-close`, {
      method: 'POST',
      body: JSON.stringify({ sellerId, proposalValue }),
    });
  }

  // Recalcular todas as metas baseado em vendas reais
  async recalculateAllGoals(): Promise<ApiResponse<{
    goalId: string;
    title: string;
    vendorId: string;
    oldValue: number;
    newValue: number;
    proposalsCount: number;
    percentage: number;
  }[]>> {
    if (DEMO_MODE && this.mockMethods) return this.mockMethods.recalculateAllGoals();
    return this.request(`/goals/recalculate`, {
      method: 'POST',
    });
  }

  async getGoalsDashboard(period: 'day' | 'week' | 'month' | 'year' = 'month', userId?: string): Promise<ApiResponse<{
    stats: {
      total: number;
      completed: number;
      active: number;
      averageProgress: number;
      totalTarget: number;
      totalCurrent: number;
    };
    goals: Goal[];
    byCategory: Record<string, {
      total: number;
      completed: number;
      current: number;
      target: number;
    }>;
    byType: Record<string, {
      total: number;
      completed: number;
      current: number;
      target: number;
    }>;
    period: {
      start: string;
      end: string;
    };
  }>> {
    if (DEMO_MODE && this.mockMethods) {
      let filteredGoals = this.mockData.goals;
      if (userId) {
        filteredGoals = filteredGoals.filter((g: Goal) => g.assignedTo === userId);
      }
      
      const totalTarget = filteredGoals.reduce((sum: number, g: Goal) => sum + g.targetValue, 0);
      const totalCurrent = filteredGoals.reduce((sum: number, g: Goal) => sum + g.currentValue, 0);
      const avgProgress = filteredGoals.length > 0 
        ? filteredGoals.reduce((sum: number, g: Goal) => sum + g.progress.percentage, 0) / filteredGoals.length
        : 0;
      
      return this.createMockResponse({
        stats: {
          total: filteredGoals.length,
          completed: filteredGoals.filter((g: Goal) => g.status === 'completed').length,
          active: filteredGoals.filter((g: Goal) => g.status === 'active').length,
          averageProgress: avgProgress,
          totalTarget,
          totalCurrent
        },
        goals: filteredGoals,
        byCategory: {
          sales: {
            total: filteredGoals.filter((g: Goal) => g.category === 'sales').length,
            completed: 0,
            current: totalCurrent,
            target: totalTarget
          }
        },
        byType: {
          monthly: {
            total: filteredGoals.filter((g: Goal) => g.type === 'monthly').length,
            completed: 0,
            current: totalCurrent,
            target: totalTarget
          }
        },
        period: {
          start: new Date().toISOString(),
          end: new Date().toISOString()
        }
      });
    }
    
    const params = new URLSearchParams({
      period,
      ...(userId && { userId }),
    });
    
    return this.request(`/goals/dashboard?${params.toString()}`);
  }
}

export const apiService = new ApiService();
