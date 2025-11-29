// MÉTODOS MOCKADOS PARA O MODO DEMO
// Este arquivo contém implementações mockadas de todos os métodos da API

import {
  User, Client, Distributor, Product, Proposal, Goal, Event, Notification, Notice,
  ApiResponse, ProposalStats
} from './api';

export class MockApiMethods {
  private mockData: any;
  
  constructor(mockData: any) {
    this.mockData = mockData;
  }
  
  private async delay() {
    await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));
  }
  
  private createResponse<T>(data: T, pagination?: any): Promise<ApiResponse<T>> {
    return Promise.resolve({
      success: true,
      data,
      ...(pagination && { pagination })
    });
  }
  
  private saveMockData() {
    try {
      localStorage.setItem('sellone_demo_data', JSON.stringify(this.mockData));
    } catch (e) {
      console.error('Erro ao salvar dados:', e);
    }
  }
  
  // ===== USUÁRIOS =====
  async getUsers(page = 1, limit = 20, search = '', role = '') {
    await this.delay();
    
    let filtered = [...this.mockData.users];
    
    if (search) {
      filtered = filtered.filter((u: User) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (role) {
      filtered = filtered.filter((u: User) => u.role === role);
    }
    
    return this.createResponse(filtered, { current: page, pages: 1, total: filtered.length });
  }
  
  async getUser(id: string) {
    await this.delay();
    const user = this.mockData.users.find((u: User) => u._id === id);
    if (!user) throw new Error('Usuário não encontrado');
    return this.createResponse(user);
  }
  
  async createUser(userData: any) {
    await this.delay();
    const newUser: User = {
      _id: 'u' + Date.now(),
      ...userData,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.users.push(newUser);
    this.saveMockData();
    return this.createResponse(newUser);
  }
  
  async updateUser(id: string, userData: any) {
    await this.delay();
    const index = this.mockData.users.findIndex((u: User) => u._id === id);
    if (index === -1) throw new Error('Usuário não encontrado');
    this.mockData.users[index] = { ...this.mockData.users[index], ...userData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.users[index]);
  }
  
  async deleteUser(id: string) {
    await this.delay();
    const index = this.mockData.users.findIndex((u: User) => u._id === id);
    if (index === -1) throw new Error('Usuário não encontrado');
    this.mockData.users.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  // ===== CLIENTES =====
  async getClients(page = 1, limit = 10, search = '', uf = '', classificacao = '') {
    await this.delay();
    
    let filtered = [...this.mockData.clients];
    
    if (search) {
      filtered = filtered.filter((c: Client) =>
        c.razaoSocial.toLowerCase().includes(search.toLowerCase()) ||
        c.nomeFantasia?.toLowerCase().includes(search.toLowerCase()) ||
        c.cnpj.includes(search)
      );
    }
    
    if (uf) {
      filtered = filtered.filter((c: Client) => c.endereco.uf === uf);
    }
    
    if (classificacao) {
      filtered = filtered.filter((c: Client) => c.classificacao === classificacao);
    }
    
    return this.createResponse(filtered, { current: page, pages: 1, total: filtered.length });
  }
  
  async getClient(id: string) {
    await this.delay();
    const client = this.mockData.clients.find((c: Client) => c._id === id);
    if (!client) throw new Error('Cliente não encontrado');
    return this.createResponse(client);
  }
  
  async createClient(clientData: any) {
    await this.delay();
    const newClient: Client = {
      _id: 'c' + Date.now(),
      ...clientData,
      isActive: true,
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.clients.push(newClient);
    this.saveMockData();
    return this.createResponse(newClient);
  }
  
  async updateClient(id: string, clientData: any) {
    await this.delay();
    const index = this.mockData.clients.findIndex((c: Client) => c._id === id);
    if (index === -1) throw new Error('Cliente não encontrado');
    this.mockData.clients[index] = { ...this.mockData.clients[index], ...clientData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.clients[index]);
  }
  
  async deleteClient(id: string) {
    await this.delay();
    const index = this.mockData.clients.findIndex((c: Client) => c._id === id);
    if (index === -1) throw new Error('Cliente não encontrado');
    this.mockData.clients.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  // ===== DISTRIBUIDORES =====
  async getDistributors(page = 1, limit = 10, search = '') {
    await this.delay();
    
    let filtered = [...this.mockData.distributors];
    
    if (search) {
      filtered = filtered.filter((d: Distributor) =>
        d.razaoSocial?.toLowerCase().includes(search.toLowerCase()) ||
        d.apelido?.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    return this.createResponse(filtered, { current: page, pages: 1, total: filtered.length });
  }
  
  async getDistributor(id: string) {
    await this.delay();
    const dist = this.mockData.distributors.find((d: Distributor) => d._id === id);
    if (!dist) throw new Error('Distribuidor não encontrado');
    return this.createResponse(dist);
  }
  
  async createDistributor(distData: any) {
    await this.delay();
    const newDist: Distributor = {
      _id: 'd' + Date.now(),
      ...distData,
      isActive: true,
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.distributors.push(newDist);
    this.saveMockData();
    return this.createResponse(newDist);
  }
  
  async updateDistributor(id: string, distData: any) {
    await this.delay();
    const index = this.mockData.distributors.findIndex((d: Distributor) => d._id === id);
    if (index === -1) throw new Error('Distribuidor não encontrado');
    this.mockData.distributors[index] = { ...this.mockData.distributors[index], ...distData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.distributors[index]);
  }
  
  async deleteDistributor(id: string) {
    await this.delay();
    const index = this.mockData.distributors.findIndex((d: Distributor) => d._id === id);
    if (index === -1) throw new Error('Distribuidor não encontrado');
    this.mockData.distributors.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  // ===== PRODUTOS =====
  async getProduct(id: string) {
    await this.delay();
    const product = this.mockData.products.find((p: Product) => p._id === id);
    if (!product) throw new Error('Produto não encontrado');
    return this.createResponse(product);
  }
  
  async createProduct(productData: any) {
    await this.delay();
    const newProduct: Product = {
      _id: 'p' + Date.now(),
      ...productData,
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.products.push(newProduct);
    this.saveMockData();
    return this.createResponse(newProduct);
  }
  
  async updateProduct(id: string, productData: any) {
    await this.delay();
    const index = this.mockData.products.findIndex((p: Product) => p._id === id);
    if (index === -1) throw new Error('Produto não encontrado');
    this.mockData.products[index] = { ...this.mockData.products[index], ...productData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.products[index]);
  }
  
  async deleteProduct(id: string) {
    await this.delay();
    const index = this.mockData.products.findIndex((p: Product) => p._id === id);
    if (index === -1) throw new Error('Produto não encontrado');
    this.mockData.products.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  async getCategories(): Promise<ApiResponse<string[]>> {
    await this.delay();
    const categories: string[] = Array.from(new Set(this.mockData.products.map((p: Product) => p.category)));
    return this.createResponse<string[]>(categories);
  }
  
  // ===== PROPOSTAS =====
  async getProposal(id: string) {
    await this.delay();
    const proposal = this.mockData.proposals.find((p: Proposal) => p._id === id);
    if (!proposal) throw new Error('Proposta não encontrada');
    return this.createResponse(proposal);
  }
  
  async createProposal(proposalData: any) {
    await this.delay();
    const newProposal: Proposal = {
      _id: 'pr' + Date.now(),
      proposalNumber: 'PROP-2024-' + String(this.mockData.proposals.length + 1).padStart(3, '0'),
      ...proposalData,
      status: proposalData.status || 'negociacao',
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.proposals.push(newProposal);
    this.saveMockData();
    return this.createResponse(newProposal);
  }
  
  async updateProposal(id: string, proposalData: any) {
    await this.delay();
    const index = this.mockData.proposals.findIndex((p: Proposal) => p._id === id);
    if (index === -1) throw new Error('Proposta não encontrada');
    this.mockData.proposals[index] = { ...this.mockData.proposals[index], ...proposalData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.proposals[index]);
  }
  
  async deleteProposal(id: string) {
    await this.delay();
    const index = this.mockData.proposals.findIndex((p: Proposal) => p._id === id);
    if (index === -1) throw new Error('Proposta não encontrada');
    this.mockData.proposals.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  async getProposalStats() {
    await this.delay();
    const stats: ProposalStats = {
      totalProposals: this.mockData.proposals.length,
      draftProposals: 0,
      sentProposals: this.mockData.proposals.filter((p: Proposal) => p.status === 'negociacao').length,
      acceptedProposals: this.mockData.proposals.filter((p: Proposal) => p.status === 'venda_fechada').length,
      rejectedProposals: this.mockData.proposals.filter((p: Proposal) => p.status === 'venda_perdida').length,
      expiredProposals: this.mockData.proposals.filter((p: Proposal) => p.status === 'expirada').length
    };
    return this.createResponse(stats);
  }
  
  async getLossReasonsStats(): Promise<any> {
    await this.delay();
    
    return this.createResponse([
      {
        reason: 'preco_concorrente',
        label: 'Preço Concorrente',
        count: 12,
        totalValue: 285000
      },
      {
        reason: 'prazo_entrega',
        label: 'Prazo de Entrega',
        count: 8,
        totalValue: 145000
      },
      {
        reason: 'condicao_pagamento',
        label: 'Condição de Pagamento',
        count: 6,
        totalValue: 98000
      },
      {
        reason: 'cliente_desistiu',
        label: 'Cliente Desistiu',
        count: 5,
        totalValue: 72000
      },
      {
        reason: 'sem_retorno',
        label: 'Sem Retorno do Cliente',
        count: 4,
        totalValue: 54000
      }
    ]);
  }
  
  async getProposalsDashboardStats(): Promise<any> {
    await this.delay();
    
    const proposals = this.mockData.proposals || [];
    
    // Filtrar por status
    const closedProposals = proposals.filter((p: Proposal) => p.status === 'venda_fechada');
    const negociacaoProposals = proposals.filter((p: Proposal) => p.status === 'negociacao');
    const lostProposals = proposals.filter((p: Proposal) => p.status === 'venda_perdida');
    const expiredProposals = proposals.filter((p: Proposal) => p.status === 'expirada');
    
    // Calcular valores totais
    const totalValue = proposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    const closedValue = closedProposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    const negociacaoValue = negociacaoProposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    const lostValue = lostProposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    const expiredValue = expiredProposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    
    return this.createResponse({
      proposalStats: {
        totalProposals: proposals.length,
        totalValue: totalValue,
        negociacaoProposals: negociacaoProposals.length,
        negociacaoValue: negociacaoValue,
        vendaFechadaProposals: closedProposals.length,
        vendaFechadaValue: closedValue,
        vendaPerdidaProposals: lostProposals.length,
        vendaPerdidaValue: lostValue,
        expiradaProposals: expiredProposals.length,
        expiradaValue: expiredValue
      },
      salesStats: {
        totalRevenue: closedValue,
        totalSales: closedProposals.length,
        averageSale: closedProposals.length > 0 ? closedValue / closedProposals.length : 0,
        totalItems: closedProposals.reduce((sum: number, p: Proposal) => {
          return sum + (p.items?.reduce((itemSum: number, item: any) => itemSum + (item.quantity || 0), 0) || 0);
        }, 0)
      }
    });
  }
  
  async getVendedorProposals(vendedorId: string, page = 1, limit = 10, status?: string) {
    await this.delay();
    
    let filtered = this.mockData.proposals.filter((p: Proposal) => p.seller._id === vendedorId);
    
    if (status) {
      filtered = filtered.filter((p: Proposal) => p.status === status);
    }
    
    const closedProposals = filtered.filter((p: Proposal) => p.status === 'venda_fechada');
    
    return {
      success: true,
      data: filtered,
      stats: {
        totalProposals: filtered.length,
        negociacaoProposals: filtered.filter((p: Proposal) => p.status === 'negociacao').length,
        vendaFechadaProposals: closedProposals.length,
        vendaPerdidaProposals: filtered.filter((p: Proposal) => p.status === 'venda_perdida').length,
        expiradaProposals: filtered.filter((p: Proposal) => p.status === 'expirada').length,
        totalRevenue: closedProposals.reduce((sum: number, p: Proposal) => sum + p.total, 0)
      },
      pagination: { current: page, pages: 1, total: filtered.length }
    };
  }
  
  // ===== METAS =====
  async getGoals(page = 1, limit = 50, filters?: any) {
    await this.delay();
    
    let filtered = [...this.mockData.goals];
    
    if (filters?.assignedTo) {
      filtered = filtered.filter((g: Goal) => g.assignedTo === filters.assignedTo);
    }
    
    if (filters?.status) {
      filtered = filtered.filter((g: Goal) => g.status === filters.status);
    }
    
    return this.createResponse(filtered, { current: page, pages: 1, total: filtered.length });
  }
  
  async getGoal(id: string) {
    await this.delay();
    const goal = this.mockData.goals.find((g: Goal) => g._id === id);
    if (!goal) throw new Error('Meta não encontrada');
    return this.createResponse(goal);
  }
  
  async createGoal(goalData: any) {
    await this.delay();
    const newGoal: Goal = {
      _id: 'g' + Date.now(),
      ...goalData,
      currentValue: 0,
      progress: {
        percentage: 0,
        lastUpdated: new Date().toISOString(),
        milestones: []
      },
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.goals.push(newGoal);
    this.saveMockData();
    return this.createResponse(newGoal);
  }
  
  async updateGoal(id: string, goalData: any) {
    await this.delay();
    const index = this.mockData.goals.findIndex((g: Goal) => g._id === id);
    if (index === -1) throw new Error('Meta não encontrada');
    this.mockData.goals[index] = { ...this.mockData.goals[index], ...goalData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.goals[index]);
  }
  
  async deleteGoal(id: string) {
    await this.delay();
    const index = this.mockData.goals.findIndex((g: Goal) => g._id === id);
    if (index === -1) throw new Error('Meta não encontrada');
    this.mockData.goals.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  async recalculateAllGoals() {
    await this.delay();
    return this.createResponse([]);
  }
  
  // ===== EVENTOS =====
  async getEvents(page = 1, limit = 100) {
    await this.delay();
    return this.createResponse(this.mockData.events, { current: page, pages: 1, total: this.mockData.events.length });
  }
  
  async getEvent(id: string) {
    await this.delay();
    const event = this.mockData.events.find((e: Event) => e._id === id);
    if (!event) throw new Error('Evento não encontrado');
    return this.createResponse(event);
  }
  
  async createEvent(eventData: any) {
    await this.delay();
    const newEvent: Event = {
      _id: 'e' + Date.now(),
      ...eventData,
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.events.push(newEvent);
    this.saveMockData();
    return this.createResponse(newEvent);
  }
  
  async updateEvent(id: string, eventData: any) {
    await this.delay();
    const index = this.mockData.events.findIndex((e: Event) => e._id === id);
    if (index === -1) throw new Error('Evento não encontrado');
    this.mockData.events[index] = { ...this.mockData.events[index], ...eventData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.events[index]);
  }
  
  async updateEventStatus(id: string, status: any) {
    return this.updateEvent(id, { status });
  }
  
  async deleteEvent(id: string) {
    await this.delay();
    const index = this.mockData.events.findIndex((e: Event) => e._id === id);
    if (index === -1) throw new Error('Evento não encontrado');
    this.mockData.events.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  // ===== NOTIFICAÇÕES =====
  async getNotifications(page = 1, limit = 20, unreadOnly = false) {
    await this.delay();
    
    let filtered = [...this.mockData.notifications];
    
    if (unreadOnly) {
      filtered = filtered.filter((n: Notification) => !n.isRead);
    }
    
    return this.createResponse(filtered, { current: page, pages: 1, total: filtered.length });
  }
  
  async getUnreadNotificationCount() {
    await this.delay();
    const count = this.mockData.notifications.filter((n: Notification) => !n.isRead).length;
    return this.createResponse({ count });
  }
  
  async markNotificationAsRead(id: string) {
    await this.delay();
    const index = this.mockData.notifications.findIndex((n: Notification) => n._id === id);
    if (index !== -1) {
      this.mockData.notifications[index].isRead = true;
      this.mockData.notifications[index].readAt = new Date().toISOString();
      this.saveMockData();
      return this.createResponse(this.mockData.notifications[index]);
    }
    throw new Error('Notificação não encontrada');
  }
  
  async markAllNotificationsAsRead() {
    await this.delay();
    this.mockData.notifications.forEach((n: Notification) => {
      n.isRead = true;
      n.readAt = new Date().toISOString();
    });
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  async deleteNotification(id: string) {
    await this.delay();
    const index = this.mockData.notifications.findIndex((n: Notification) => n._id === id);
    if (index !== -1) {
      this.mockData.notifications.splice(index, 1);
      this.saveMockData();
      return this.createResponse(undefined);
    }
    throw new Error('Notificação não encontrada');
  }
  
  // ===== AVISOS =====
  async getNotices() {
    await this.delay();
    return this.createResponse(this.mockData.notices);
  }
  
  async createNotice(noticeData: any) {
    await this.delay();
    const newNotice: Notice = {
      _id: 'no' + Date.now(),
      ...noticeData,
      isActive: true,
      createdBy: this.mockData.users[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.mockData.notices.push(newNotice);
    this.saveMockData();
    return this.createResponse(newNotice);
  }
  
  async updateNotice(id: string, noticeData: any) {
    await this.delay();
    const index = this.mockData.notices.findIndex((n: Notice) => n._id === id);
    if (index === -1) throw new Error('Aviso não encontrado');
    this.mockData.notices[index] = { ...this.mockData.notices[index], ...noticeData, updatedAt: new Date().toISOString() };
    this.saveMockData();
    return this.createResponse(this.mockData.notices[index]);
  }
  
  async deleteNotice(id: string) {
    await this.delay();
    const index = this.mockData.notices.findIndex((n: Notice) => n._id === id);
    if (index === -1) throw new Error('Aviso não encontrado');
    this.mockData.notices.splice(index, 1);
    this.saveMockData();
    return this.createResponse(undefined);
  }
  
  // ===== DASHBOARD PRINCIPAL =====
  async getProposalsDashboardSales(): Promise<any> {
    await this.delay();
    
    const closedProposals = this.mockData.proposals.filter((p: Proposal) => p.status === 'venda_fechada');
    const totalRevenue = closedProposals.reduce((sum: number, p: Proposal) => sum + (p.total || 0), 0);
    const totalItems = closedProposals.reduce((sum: number, p: Proposal) => {
      return sum + (p.items?.reduce((itemSum: number, item: any) => itemSum + (item.quantity || 0), 0) || 0);
    }, 0);
    
    // Calcular produtos mais vendidos baseado nas propostas reais
    const productSales: any = {};
    closedProposals.forEach((p: Proposal) => {
      p.items?.forEach((item: any) => {
        const productName = item.product?.name || 'Produto';
        if (!productSales[productName]) {
          productSales[productName] = {
            name: productName,
            sales: 0,
            revenue: 0,
            quantity: 0
          };
        }
        productSales[productName].sales += 1;
        productSales[productName].revenue += item.total || 0;
        productSales[productName].quantity += item.quantity || 0;
      });
    });
    
    const topProducts = Object.values(productSales)
      .sort((a: any, b: any) => b.revenue - a.revenue)
      .slice(0, 5);
    
    return this.createResponse({
      salesStats: {
        totalRevenue: totalRevenue,
        totalSales: closedProposals.length,
        averageSale: closedProposals.length > 0 ? totalRevenue / closedProposals.length : 0,
        totalItems: totalItems
      },
      topProducts: topProducts.length > 0 ? topProducts : [
        {
          name: 'Câmera IP 4K',
          sales: 32,
          revenue: 272000,
          quantity: 320
        },
        {
          name: 'Roteador WiFi 6 Pro',
          sales: 45,
          revenue: 287500,
          quantity: 370
        },
        {
          name: 'Switch Gigabit 24 Portas',
          sales: 28,
          revenue: 168000,
          quantity: 140
        }
      ],
      monthlyData: [
        { month: 1, year: 2024, revenue: 145000, sales: 3, totalProposals: 8, approvedProposals: 3 },
        { month: 2, year: 2024, revenue: 398500, sales: 3, totalProposals: 12, approvedProposals: 3 },
        { month: 3, year: 2024, revenue: 278000, sales: 2, totalProposals: 10, approvedProposals: 2 },
        { month: 4, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 5, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 6, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 7, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 8, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 9, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 10, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 11, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 },
        { month: 12, year: 2024, revenue: 0, sales: 0, totalProposals: 0, approvedProposals: 0 }
      ]
    });
  }
  
  // ===== DASHBOARD DE IA =====
  async getAIDashboard(): Promise<any> {
    await this.delay();
    
    return this.createResponse({
      scoreDistribution: {
        alto: 2,
        medio: 1,
        baixo: 1,
        muito_baixo: 0,
        totalValue: 466600
      },
      topProposals: [
        {
          proposalId: 'pr4',
          proposalNumber: 'PROP-2024-004',
          client: 'Global Networks Inc',
          value: 201000,
          score: 92.5,
          percentual: 92.5,
          level: 'alto',
          action: 'Proposta com altíssima chance de conversão. Fazer follow-up urgente.',
          confidence: 0.92
        },
        {
          proposalId: 'pr1',
          proposalNumber: 'PROP-2024-001',
          client: 'Empresa Demo LTDA',
          value: 120500,
          score: 85.2,
          percentual: 85.2,
          level: 'alto',
          action: 'Excelente oportunidade. Manter contato próximo.',
          confidence: 0.85
        },
        {
          proposalId: 'pr2',
          proposalNumber: 'PROP-2024-002',
          client: 'Tech Solutions S.A.',
          value: 145000,
          score: 78.5,
          percentual: 78.5,
          level: 'medio',
          action: 'Boa chance de conversão. Negociar condições.',
          confidence: 0.78
        }
      ],
      atRiskProposals: [
        {
          proposalId: 'pr3',
          proposalNumber: 'PROP-2024-003',
          client: 'Empresa Demo LTDA',
          value: 24100,
          score: 35.8,
          percentual: 35.8,
          level: 'baixo',
          action: 'Risco de perda. Revisar proposta urgentemente.'
        }
      ],
      topSellers: [
        {
          name: 'João Vendedor',
          proposals: 3,
          avgScore: 85.6,
          totalValue: 345600,
          weight: 65
        },
        {
          name: 'Maria Vendedora',
          proposals: 1,
          avgScore: 78.5,
          totalValue: 145000,
          weight: 35
        }
      ],
      topClients: [
        {
          name: 'Global Networks Inc',
          proposals: 1,
          avgScore: 92.5
        },
        {
          name: 'Tech Solutions S.A.',
          proposals: 1,
          avgScore: 78.5
        }
      ],
      conversionRates: [
        {
          level: 'alto',
          rate: 85.5,
          closed: 17,
          total: 20
        },
        {
          level: 'medio',
          rate: 62.3,
          closed: 10,
          total: 16
        },
        {
          level: 'baixo',
          rate: 28.5,
          closed: 4,
          total: 14
        },
        {
          level: 'muito_baixo',
          rate: 10.2,
          closed: 1,
          total: 10
        }
      ],
      stats: {
        totalProposalsAnalyzed: 60,
        avgScore: 72.8,
        highScoreCount: 20,
        lowScoreCount: 14
      },
      forecast: {
        next7Days: {
          sales: 3,
          revenue: 285000,
          confidence: 0.82,
          lowerBound: 220000,
          upperBound: 350000
        },
        next30Days: {
          sales: 12,
          revenue: 1180000,
          confidence: 0.75,
          lowerBound: 950000,
          upperBound: 1450000
        },
        trends: {
          direction: 'up',
          rate: 15.5,
          periodComparison: 12.3,
          strength: 'strong',
          description: 'Tendência de crescimento forte nos próximos 30 dias'
        },
        goalComparison: {
          hasGoals: true,
          goal: 1000000,
          forecast: 1180000,
          difference: 180000,
          percentageDiff: 18,
          status: 'on_track',
          achievementProbability: 0.85
        }
      },
      overview: {
        totalRevenue: 5867500, // Total anual
        totalProposals: 287,
        conversionRate: 68.5,
        averageTicket: 163750,
        predictedRevenue: 720000, // Previsão próximo mês
        trend: 'up'
      },
      insights: [
        {
          id: 'i1',
          type: 'opportunity',
          title: 'Oportunidade de Upsell',
          description: 'Clientes que compraram Roteadores têm 85% de chance de comprar Switches nos próximos 30 dias',
          impact: 'high',
          potentialRevenue: 180000,
          confidence: 0.85,
          action: 'Criar campanha direcionada para clientes de Roteadores',
          createdAt: new Date().toISOString()
        },
        {
          id: 'i2',
          type: 'risk',
          title: 'Risco de Churn',
          description: '5 clientes grandes não fizeram pedidos nos últimos 60 dias',
          impact: 'high',
          potentialLoss: 95000,
          confidence: 0.72,
          action: 'Entrar em contato imediatamente com estes clientes',
          createdAt: new Date().toISOString()
        },
        {
          id: 'i3',
          type: 'trend',
          title: 'Crescimento em Segurança',
          description: 'Categoria "Segurança" cresceu 145% nos últimos 3 meses',
          impact: 'medium',
          potentialRevenue: 250000,
          confidence: 0.91,
          action: 'Ampliar estoque de produtos de segurança',
          createdAt: new Date().toISOString()
        },
        {
          id: 'i4',
          type: 'opportunity',
          title: 'Melhor Período de Vendas',
          description: 'Vendas aumentam 40% entre os dias 10-15 de cada mês',
          impact: 'medium',
          potentialRevenue: 120000,
          confidence: 0.88,
          action: 'Concentrar esforços comerciais neste período',
          createdAt: new Date().toISOString()
        }
      ],
      predictions: {
        nextMonth: {
          revenue: 720000,
          sales: 42,
          confidence: 0.87,
          factors: [
            { name: 'Sazonalidade', impact: 15, positive: true },
            { name: 'Histórico vendedores', impact: 25, positive: true },
            { name: 'Pipeline atual', impact: 30, positive: true },
            { name: 'Economia', impact: -5, positive: false }
          ]
        },
        next3Months: {
          revenue: 2100000,
          sales: 118,
          confidence: 0.79
        },
        topOpportunities: [
          {
            clientName: 'Empresa Demo LTDA',
            probability: 0.92,
            estimatedValue: 85000,
            expectedDate: '2024-12-15',
            recommendation: 'Follow-up urgente - proposta quase fechada'
          },
          {
            clientName: 'Tech Solutions S.A.',
            probability: 0.78,
            estimatedValue: 120000,
            expectedDate: '2024-12-20',
            recommendation: 'Oferecer desconto de 5% para fechar ainda este mês'
          },
          {
            clientName: 'Global Networks Inc',
            probability: 0.65,
            estimatedValue: 95000,
            expectedDate: '2025-01-10',
            recommendation: 'Agendar reunião presencial'
          }
        ]
      },
      anomalies: [
        {
          id: 'a1',
          type: 'spike',
          severity: 'warning',
          title: 'Pico Incomum de Vendas',
          description: 'Vendas de Access Points 3x acima da média na última semana',
          value: 45,
          expected: 15,
          difference: 200,
          detectedAt: '2024-11-25T10:00:00.000Z',
          possibleCause: 'Promoção ou demanda sazonal'
        },
        {
          id: 'a2',
          type: 'drop',
          severity: 'critical',
          title: 'Queda em Propostas',
          description: 'Número de propostas criadas caiu 35% esta semana',
          value: 13,
          expected: 20,
          difference: -35,
          detectedAt: '2024-11-26T14:00:00.000Z',
          possibleCause: 'Equipe comercial com agenda reduzida'
        }
      ],
      salesByCategory: [
        {
          category: 'Redes',
          revenue: 424600,
          sales: 103,
          growth: 23.5,
          marketShare: 42
        },
        {
          category: 'Segurança',
          revenue: 544000,
          sales: 64,
          growth: 145.2,
          marketShare: 35
        },
        {
          category: 'Infraestrutura',
          revenue: 312000,
          sales: 48,
          growth: 12.8,
          marketShare: 18
        },
        {
          category: 'Comunicação',
          revenue: 156900,
          sales: 32,
          growth: -5.3,
          marketShare: 5
        }
      ],
      sellerPerformance: [
        {
          sellerId: '2',
          sellerName: 'João Vendedor',
          revenue: 327500,
          sales: 18,
          conversionRate: 72.5,
          averageTicket: 181945,
          performance: 'excellent',
          target: 300000,
          achievement: 109.2
        },
        {
          sellerId: '3',
          sellerName: 'Maria Vendedora',
          revenue: 285000,
          sales: 15,
          conversionRate: 68.2,
          averageTicket: 190000,
          performance: 'good',
          target: 280000,
          achievement: 101.8
        }
      ],
      recommendations: [
        {
          id: 'r1',
          priority: 'high',
          type: 'cross-sell',
          title: 'Pacote Redes + Segurança',
          description: 'Criar bundle de Roteador + Câmera IP com desconto de 10%',
          estimatedImpact: 135000,
          effort: 'low',
          products: ['p1', 'p3']
        },
        {
          id: 'r2',
          priority: 'high',
          type: 'retention',
          title: 'Programa de Fidelidade',
          description: 'Implementar programa para clientes recorrentes',
          estimatedImpact: 245000,
          effort: 'medium'
        },
        {
          id: 'r3',
          priority: 'medium',
          type: 'efficiency',
          title: 'Otimizar Processo de Cotação',
          description: 'Reduzir tempo médio de resposta de 48h para 24h',
          estimatedImpact: 87000,
          effort: 'high'
        }
      ],
      trends: {
        weekly: [
          { week: 1, revenue: 85000, proposals: 8 },
          { week: 2, revenue: 92000, proposals: 10 },
          { week: 3, revenue: 78000, proposals: 7 },
          { week: 4, revenue: 110000, proposals: 12 },
          { week: 5, revenue: 95000, proposals: 9 },
          { week: 6, revenue: 125000, proposals: 14 },
          { week: 7, revenue: 118000, proposals: 13 },
          { week: 8, revenue: 135000, proposals: 15 }
        ],
        bestDaysOfWeek: [
          { day: 'Segunda', revenue: 95000, avgSales: 4.2 },
          { day: 'Terça', revenue: 145000, avgSales: 6.8 },
          { day: 'Quarta', revenue: 168000, avgSales: 7.5 },
          { day: 'Quinta', revenue: 152000, avgSales: 6.9 },
          { day: 'Sexta', revenue: 128000, avgSales: 5.4 }
        ],
        bestTimeOfDay: [
          { hour: '09:00', conversions: 12, avgValue: 85000 },
          { hour: '10:00', conversions: 18, avgValue: 125000 },
          { hour: '11:00', conversions: 15, avgValue: 98000 },
          { hour: '14:00', conversions: 22, avgValue: 145000 },
          { hour: '15:00', conversions: 19, avgValue: 115000 },
          { hour: '16:00', conversions: 14, avgValue: 87000 }
        ]
      }
    });
  }
  
  // ===== OUTROS MÉTODOS =====
  async getPriceList(): Promise<any> {
    await this.delay();
    return this.createResponse([], { current: 1, pages: 1, total: 0 });
  }
  
  async getProductRecommendations(): Promise<any> {
    await this.delay();
    
    return this.createResponse([
      {
        productId: 'p2',
        productName: 'Switch Gigabit 24 Portas',
        score: 0.92,
        reason: 'Frequentemente comprado com Roteadores',
        estimatedRevenue: 84000
      },
      {
        productId: 'p3',
        productName: 'Câmera IP 4K',
        score: 0.88,
        reason: 'Alta demanda atual',
        estimatedRevenue: 68000
      },
      {
        productId: 'p4',
        productName: 'Access Point AC1750',
        score: 0.75,
        reason: 'Complemento ideal para infraestrutura',
        estimatedRevenue: 45000
      }
    ]);
  }
}

