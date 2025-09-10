// Serviço de gestão avançada de estoque da Bella Aurora

import { 
  StockItem, 
  StockMovement, 
  StockAlert, 
  BulkStockOperation,
  StockReport,
  StockConfiguration,
  StockFilterOptions,
  StockSummary,
  calculateAvailableStock,
  getStockStatus,
  calculateStockValue,
  shouldReorder
} from '@/types/stock';

class StockService {
  private readonly STORAGE_KEYS = {
    STOCK_ITEMS: 'bella_aurora_stock_items',
    STOCK_MOVEMENTS: 'bella_aurora_stock_movements',
    STOCK_ALERTS: 'bella_aurora_stock_alerts',
    STOCK_CONFIG: 'bella_aurora_stock_config',
    BULK_OPERATIONS: 'bella_aurora_bulk_operations'
  };

  // Configuração padrão
  private defaultConfig: StockConfiguration = {
    autoReorderEnabled: false,
    lowStockThreshold: 20, // 20%
    emailNotifications: true,
    stockReservationTimeout: 30, // 30 minutos
    allowNegativeStock: false,
    trackStockMovements: true,
    defaultLocation: 'Estoque Principal'
  };

  // Inicializar dados padrão
  initializeDefaultData(): void {
    if (!localStorage.getItem(this.STORAGE_KEYS.STOCK_ITEMS)) {
      const defaultStockItems: StockItem[] = [
        {
          id: 'stock-1',
          productId: '1',
          productName: 'Anel Solitário Dourado',
          sku: 'BA-AN-001',
          currentStock: 15,
          reservedStock: 2,
          availableStock: 13,
          minStockLevel: 5,
          maxStockLevel: 50,
          reorderPoint: 8,
          isUnlimitedStock: false,
          isActive: true,
          location: 'Estoque Principal',
          supplier: 'Fornecedor Premium',
          costPrice: 89.90,
          lastUpdated: new Date(),
          createdAt: new Date()
        },
        {
          id: 'stock-2',
          productId: '2',
          productName: 'Brincos Pérola Clássicos',
          sku: 'BA-BR-001',
          currentStock: 8,
          reservedStock: 1,
          availableStock: 7,
          minStockLevel: 10,
          maxStockLevel: 40,
          reorderPoint: 12,
          isUnlimitedStock: false,
          isActive: true,
          location: 'Estoque Principal',
          supplier: 'Fornecedor Premium',
          costPrice: 67.90,
          lastUpdated: new Date(),
          createdAt: new Date()
        },
        {
          id: 'stock-3',
          productId: '3',
          productName: 'Colar Coração Delicado',
          sku: 'BA-CO-001',
          currentStock: 25,
          reservedStock: 0,
          availableStock: 25,
          minStockLevel: 8,
          maxStockLevel: 60,
          reorderPoint: 10,
          isUnlimitedStock: false,
          isActive: true,
          location: 'Estoque Principal',
          supplier: 'Fornecedor Premium',
          costPrice: 78.90,
          lastUpdated: new Date(),
          createdAt: new Date()
        },
        {
          id: 'stock-4',
          productId: '4',
          productName: 'Pulseira Charm Personalizada',
          sku: 'BA-PU-001',
          currentStock: 0,
          reservedStock: 0,
          availableStock: 0,
          minStockLevel: 6,
          maxStockLevel: 30,
          reorderPoint: 8,
          isUnlimitedStock: false,
          isActive: true,
          location: 'Estoque Principal',
          supplier: 'Fornecedor Premium',
          costPrice: 95.90,
          lastUpdated: new Date(),
          createdAt: new Date()
        }
      ];

      localStorage.setItem(this.STORAGE_KEYS.STOCK_ITEMS, JSON.stringify(defaultStockItems));
    }

    if (!localStorage.getItem(this.STORAGE_KEYS.STOCK_CONFIG)) {
      localStorage.setItem(this.STORAGE_KEYS.STOCK_CONFIG, JSON.stringify(this.defaultConfig));
    }

    if (!localStorage.getItem(this.STORAGE_KEYS.STOCK_MOVEMENTS)) {
      localStorage.setItem(this.STORAGE_KEYS.STOCK_MOVEMENTS, JSON.stringify([]));
    }

    if (!localStorage.getItem(this.STORAGE_KEYS.STOCK_ALERTS)) {
      localStorage.setItem(this.STORAGE_KEYS.STOCK_ALERTS, JSON.stringify([]));
    }

    // Gerar alertas iniciais
    this.generateAlerts();
  }

  // Obter todos os itens de estoque
  getAllStockItems(): StockItem[] {
    const items = localStorage.getItem(this.STORAGE_KEYS.STOCK_ITEMS);
    return items ? JSON.parse(items).map((item: any) => ({
      ...item,
      lastUpdated: new Date(item.lastUpdated),
      createdAt: new Date(item.createdAt)
    })) : [];
  }

  // Obter item de estoque por ID
  getStockItemById(id: string): StockItem | null {
    const items = this.getAllStockItems();
    return items.find(item => item.id === id) || null;
  }

  // Obter item de estoque por ID do produto
  getStockItemByProductId(productId: string): StockItem | null {
    const items = this.getAllStockItems();
    return items.find(item => item.productId === productId) || null;
  }

  // Filtrar itens de estoque
  filterStockItems(filters: StockFilterOptions): StockItem[] {
    let items = this.getAllStockItems();

    if (filters.search) {
      const search = filters.search.toLowerCase();
      items = items.filter(item => 
        item.productName.toLowerCase().includes(search) ||
        item.sku.toLowerCase().includes(search)
      );
    }

    if (filters.stockStatus) {
      items = items.filter(item => getStockStatus(item) === filters.stockStatus);
    }

    if (filters.location) {
      items = items.filter(item => item.location === filters.location);
    }

    if (filters.supplier) {
      items = items.filter(item => item.supplier === filters.supplier);
    }

    // Ordenação
    if (filters.sortBy) {
      items.sort((a, b) => {
        let aValue: any, bValue: any;

        switch (filters.sortBy) {
          case 'name':
            aValue = a.productName;
            bValue = b.productName;
            break;
          case 'stock':
            aValue = a.currentStock;
            bValue = b.currentStock;
            break;
          case 'lastUpdated':
            aValue = a.lastUpdated;
            bValue = b.lastUpdated;
            break;
          case 'value':
            aValue = calculateStockValue(a);
            bValue = calculateStockValue(b);
            break;
          default:
            return 0;
        }

        if (aValue < bValue) return filters.sortOrder === 'desc' ? 1 : -1;
        if (aValue > bValue) return filters.sortOrder === 'desc' ? -1 : 1;
        return 0;
      });
    }

    return items;
  }

  // Atualizar estoque
  updateStock(
    productId: string, 
    quantity: number, 
    type: StockMovement['type'], 
    reason: string,
    adminId: string,
    adminName: string,
    reference?: string,
    notes?: string
  ): boolean {
    try {
      const items = this.getAllStockItems();
      const itemIndex = items.findIndex(item => item.productId === productId);

      if (itemIndex === -1) {
        throw new Error('Produto não encontrado no estoque');
      }

      const item = items[itemIndex];
      const previousStock = item.currentStock;
      let newStock = previousStock;

      switch (type) {
        case 'IN':
          newStock = previousStock + Math.abs(quantity);
          break;
        case 'OUT':
          newStock = previousStock - Math.abs(quantity);
          break;
        case 'ADJUSTMENT':
          newStock = quantity;
          break;
        case 'RESERVED':
          item.reservedStock += Math.abs(quantity);
          break;
        case 'RELEASED':
          item.reservedStock = Math.max(0, item.reservedStock - Math.abs(quantity));
          break;
      }

      // Verificar se permite estoque negativo
      const config = this.getConfiguration();
      if (!config.allowNegativeStock && newStock < 0) {
        throw new Error('Estoque insuficiente para esta operação');
      }

      // Atualizar item
      if (type !== 'RESERVED' && type !== 'RELEASED') {
        item.currentStock = Math.max(0, newStock);
      }
      item.availableStock = calculateAvailableStock(item);
      item.lastUpdated = new Date();

      // Salvar alterações
      items[itemIndex] = item;
      localStorage.setItem(this.STORAGE_KEYS.STOCK_ITEMS, JSON.stringify(items));

      // Registrar movimento
      if (config.trackStockMovements) {
        this.addStockMovement({
          id: `mov-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          productId,
          productName: item.productName,
          sku: item.sku,
          type,
          quantity: Math.abs(quantity),
          previousStock,
          newStock: item.currentStock,
          reason,
          reference,
          adminId,
          adminName,
          timestamp: new Date(),
          notes
        });
      }

      // Gerar alertas
      this.generateAlerts();

      return true;
    } catch (error) {
      console.error('Erro ao atualizar estoque:', error);
      return false;
    }
  }

  // Adicionar movimento de estoque
  private addStockMovement(movement: StockMovement): void {
    const movements = this.getAllStockMovements();
    movements.unshift(movement);
    
    // Manter apenas os últimos 1000 movimentos
    if (movements.length > 1000) {
      movements.splice(1000);
    }

    localStorage.setItem(this.STORAGE_KEYS.STOCK_MOVEMENTS, JSON.stringify(movements));
  }

  // Obter movimentos de estoque
  getAllStockMovements(): StockMovement[] {
    const movements = localStorage.getItem(this.STORAGE_KEYS.STOCK_MOVEMENTS);
    return movements ? JSON.parse(movements).map((mov: any) => ({
      ...mov,
      timestamp: new Date(mov.timestamp)
    })) : [];
  }

  // Obter movimentos por produto
  getStockMovementsByProduct(productId: string): StockMovement[] {
    return this.getAllStockMovements().filter(mov => mov.productId === productId);
  }

  // Gerar alertas de estoque
  generateAlerts(): void {
    const items = this.getAllStockItems();
    const existingAlerts = this.getAllStockAlerts();
    const newAlerts: StockAlert[] = [];

    items.forEach(item => {
      const status = getStockStatus(item);
      const alertId = `alert-${item.productId}`;

      // Verificar se já existe alerta ativo para este produto
      const existingAlert = existingAlerts.find(alert => 
        alert.productId === item.productId && alert.isActive
      );

      let shouldCreateAlert = false;
      let alertType: StockAlert['type'] = 'LOW_STOCK';
      let message = '';

      switch (status) {
        case 'OUT_OF_STOCK':
          alertType = 'OUT_OF_STOCK';
          message = `Produto ${item.productName} está sem estoque`;
          shouldCreateAlert = true;
          break;
        case 'LOW_STOCK':
          alertType = 'LOW_STOCK';
          message = `Produto ${item.productName} com estoque baixo (${item.currentStock} unidades)`;
          shouldCreateAlert = true;
          break;
      }

      if (shouldReorder(item)) {
        alertType = 'REORDER_POINT';
        message = `Produto ${item.productName} atingiu o ponto de reposição`;
        shouldCreateAlert = true;
      }

      if (shouldCreateAlert && !existingAlert) {
        newAlerts.push({
          id: `${alertId}-${Date.now()}`,
          productId: item.productId,
          productName: item.productName,
          sku: item.sku,
          type: alertType,
          message,
          currentStock: item.currentStock,
          threshold: item.minStockLevel,
          isActive: true,
          createdAt: new Date()
        });
      }

      // Resolver alertas que não são mais necessários
      if (!shouldCreateAlert && existingAlert) {
        existingAlert.isActive = false;
        existingAlert.resolvedAt = new Date();
      }
    });

    // Salvar novos alertas
    if (newAlerts.length > 0) {
      const allAlerts = [...existingAlerts, ...newAlerts];
      localStorage.setItem(this.STORAGE_KEYS.STOCK_ALERTS, JSON.stringify(allAlerts));
    }
  }

  // Obter alertas de estoque
  getAllStockAlerts(): StockAlert[] {
    const alerts = localStorage.getItem(this.STORAGE_KEYS.STOCK_ALERTS);
    return alerts ? JSON.parse(alerts).map((alert: any) => ({
      ...alert,
      createdAt: new Date(alert.createdAt),
      resolvedAt: alert.resolvedAt ? new Date(alert.resolvedAt) : undefined
    })) : [];
  }

  // Obter alertas ativos
  getActiveAlerts(): StockAlert[] {
    return this.getAllStockAlerts().filter(alert => alert.isActive);
  }

  // Resolver alerta
  resolveAlert(alertId: string, adminId: string): boolean {
    try {
      const alerts = this.getAllStockAlerts();
      const alertIndex = alerts.findIndex(alert => alert.id === alertId);

      if (alertIndex === -1) return false;

      alerts[alertIndex].isActive = false;
      alerts[alertIndex].resolvedAt = new Date();
      alerts[alertIndex].resolvedBy = adminId;

      localStorage.setItem(this.STORAGE_KEYS.STOCK_ALERTS, JSON.stringify(alerts));
      return true;
    } catch (error) {
      console.error('Erro ao resolver alerta:', error);
      return false;
    }
  }

  // Obter resumo do estoque
  getStockSummary(): StockSummary {
    const items = this.getAllStockItems();
    const movements = this.getAllStockMovements();
    const alerts = this.getActiveAlerts();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayMovements = movements.filter(mov => {
      const movDate = new Date(mov.timestamp);
      movDate.setHours(0, 0, 0, 0);
      return movDate.getTime() === today.getTime();
    });

    return {
      totalProducts: items.length,
      totalValue: items.reduce((sum, item) => sum + calculateStockValue(item), 0),
      inStockProducts: items.filter(item => getStockStatus(item) === 'IN_STOCK').length,
      lowStockProducts: items.filter(item => getStockStatus(item) === 'LOW_STOCK').length,
      outOfStockProducts: items.filter(item => getStockStatus(item) === 'OUT_OF_STOCK').length,
      unlimitedStockProducts: items.filter(item => item.isUnlimitedStock).length,
      totalMovementsToday: todayMovements.length,
      alertsCount: alerts.length
    };
  }

  // Obter configuração
  getConfiguration(): StockConfiguration {
    const config = localStorage.getItem(this.STORAGE_KEYS.STOCK_CONFIG);
    return config ? JSON.parse(config) : this.defaultConfig;
  }

  // Atualizar configuração
  updateConfiguration(config: Partial<StockConfiguration>): boolean {
    try {
      const currentConfig = this.getConfiguration();
      const newConfig = { ...currentConfig, ...config };
      localStorage.setItem(this.STORAGE_KEYS.STOCK_CONFIG, JSON.stringify(newConfig));
      return true;
    } catch (error) {
      console.error('Erro ao atualizar configuração:', error);
      return false;
    }
  }

  // Exportar dados para CSV
  exportToCSV(): string {
    const items = this.getAllStockItems();
    const headers = [
      'SKU', 'Nome do Produto', 'Estoque Atual', 'Estoque Reservado', 
      'Estoque Disponível', 'Estoque Mínimo', 'Ponto de Reposição', 
      'Localização', 'Fornecedor', 'Preço de Custo', 'Valor Total', 'Status'
    ];

    const csvContent = [
      headers.join(','),
      ...items.map(item => [
        item.sku,
        `"${item.productName}"`,
        item.currentStock,
        item.reservedStock,
        item.availableStock,
        item.minStockLevel,
        item.reorderPoint,
        `"${item.location || ''}"`,
        `"${item.supplier || ''}"`,
        item.costPrice.toFixed(2),
        calculateStockValue(item).toFixed(2),
        getStockStatus(item)
      ].join(','))
    ].join('\n');

    return csvContent;
  }
}

// Instância singleton
export const stockService = new StockService();

