// Tipos para gestão avançada de estoque da Bella Aurora

export interface StockItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  currentStock: number;
  reservedStock: number; // Estoque reservado para pedidos pendentes
  availableStock: number; // currentStock - reservedStock
  minStockLevel: number; // Nível mínimo para alerta
  maxStockLevel: number; // Nível máximo recomendado
  reorderPoint: number; // Ponto de reposição
  isUnlimitedStock: boolean; // Estoque ilimitado (produtos digitais, etc.)
  isActive: boolean;
  location?: string; // Localização física do produto
  supplier?: string; // Fornecedor
  costPrice: number; // Preço de custo
  lastUpdated: Date;
  createdAt: Date;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: 'IN' | 'OUT' | 'ADJUSTMENT' | 'RESERVED' | 'RELEASED';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  reference?: string; // Número do pedido, nota fiscal, etc.
  adminId: string;
  adminName: string;
  timestamp: Date;
  notes?: string;
}

export interface StockAlert {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: 'LOW_STOCK' | 'OUT_OF_STOCK' | 'OVERSTOCK' | 'REORDER_POINT';
  message: string;
  currentStock: number;
  threshold: number;
  isActive: boolean;
  createdAt: Date;
  resolvedAt?: Date;
  resolvedBy?: string;
}

export interface BulkStockOperation {
  id: string;
  type: 'BULK_UPDATE' | 'BULK_IMPORT' | 'BULK_EXPORT';
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  totalItems: number;
  processedItems: number;
  failedItems: number;
  errors: string[];
  adminId: string;
  adminName: string;
  startedAt: Date;
  completedAt?: Date;
  file?: string; // Caminho do arquivo para import/export
}

export interface StockReport {
  id: string;
  type: 'INVENTORY_SUMMARY' | 'STOCK_MOVEMENTS' | 'LOW_STOCK_ALERT' | 'VALUATION';
  title: string;
  description: string;
  dateRange: {
    start: Date;
    end: Date;
  };
  filters: Record<string, any>;
  data: any;
  generatedBy: string;
  generatedAt: Date;
}

export interface StockConfiguration {
  autoReorderEnabled: boolean;
  lowStockThreshold: number; // Porcentagem padrão para alerta de estoque baixo
  emailNotifications: boolean;
  stockReservationTimeout: number; // Tempo em minutos para liberar estoque reservado
  allowNegativeStock: boolean;
  trackStockMovements: boolean;
  defaultLocation: string;
}

// Interfaces para componentes de UI
export interface StockFilterOptions {
  category?: string;
  supplier?: string;
  location?: string;
  stockStatus?: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'UNLIMITED';
  sortBy?: 'name' | 'stock' | 'lastUpdated' | 'value';
  sortOrder?: 'asc' | 'desc';
  search?: string;
}

export interface StockSummary {
  totalProducts: number;
  totalValue: number;
  inStockProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  unlimitedStockProducts: number;
  totalMovementsToday: number;
  alertsCount: number;
}

// Funções utilitárias para cálculos de estoque
export const calculateAvailableStock = (item: StockItem): number => {
  if (item.isUnlimitedStock) return Infinity;
  return Math.max(0, item.currentStock - item.reservedStock);
};

export const getStockStatus = (item: StockItem): 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK' | 'UNLIMITED' => {
  if (item.isUnlimitedStock) return 'UNLIMITED';
  
  const available = calculateAvailableStock(item);
  
  if (available === 0) return 'OUT_OF_STOCK';
  if (available <= item.minStockLevel) return 'LOW_STOCK';
  return 'IN_STOCK';
};

export const calculateStockValue = (item: StockItem): number => {
  if (item.isUnlimitedStock) return 0;
  return item.currentStock * item.costPrice;
};

export const shouldReorder = (item: StockItem): boolean => {
  if (item.isUnlimitedStock) return false;
  return calculateAvailableStock(item) <= item.reorderPoint;
};

