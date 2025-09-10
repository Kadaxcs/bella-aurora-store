// Tipos para o sistema administrativo da Bella Aurora

export type AdminRole = 'super_admin' | 'admin' | 'editor' | 'viewer';

export type ResourceType = 'products' | 'stock' | 'orders' | 'users' | 'reports' | 'settings';

export type ActionType = 'view' | 'create' | 'edit' | 'delete';

export interface Permission {
  resource: ResourceType;
  actions: ActionType[];
}

export interface Admin {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string; // hash simulado
  role: AdminRole;
  permissions: Permission[];
  isActive: boolean;
  createdAt: Date;
  lastLogin?: Date;
  avatar?: string;
}

export interface AdminSession {
  admin: Admin;
  token: string;
  expiresAt: Date;
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type StockAction = 'add' | 'remove' | 'set' | 'adjust' | 'reserve' | 'release';

export interface StockInfo {
  quantity: number;
  unlimited: boolean;
  lowStockThreshold: number;
  status: StockStatus;
  reserved: number;
  available: number;
}

export interface ProductExtended {
  id: number;
  name: string;
  slug: string;
  category: string;
  categoryName: string;
  price: number;
  originalPrice?: number;
  installments: string;
  description: string;
  fullDescription: string;
  features: string[];
  material: string;
  inStock: boolean;
  featured: boolean;
  images: string[];
  rating?: number;
  reviewCount?: number;
  stock: StockInfo;
  audit: {
    createdBy: string;
    createdAt: Date;
    lastModifiedBy: string;
    lastModifiedAt: Date;
    version: number;
  };
  seo?: {
    title?: string;
    description?: string;
    keywords?: string[];
  };
  isPublished: boolean;
  publishedAt?: Date;
}

export interface StockHistory {
  id: string;
  productId: number;
  productName: string;
  adminId: string;
  adminName: string;
  action: StockAction;
  previousQuantity: number;
  newQuantity: number;
  difference: number;
  reason: string;
  timestamp: Date;
  batchId?: string; // Para operações em lote
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  resource: ResourceType;
  resourceId?: string;
  details: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
  userAgent?: string;
}

export interface AdminNotification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  adminId?: string; // Se for para um admin específico
  actionUrl?: string;
  data?: Record<string, any>;
}

export interface DashboardStats {
  totalProducts: number;
  publishedProducts: number;
  lowStockProducts: number;
  outOfStockProducts: number;
  totalValue: number;
  recentActivity: AuditLog[];
  stockAlerts: AdminNotification[];
}

export interface StockAdjustment {
  productId: number;
  quantity: number;
  action: StockAction;
  reason: string;
}

export interface BatchStockOperation {
  id: string;
  adminId: string;
  adminName: string;
  adjustments: StockAdjustment[];
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
}

export interface ProductFilter {
  search?: string;
  category?: string;
  status?: 'all' | 'published' | 'draft';
  stockStatus?: 'all' | 'in_stock' | 'low_stock' | 'out_of_stock';
  featured?: boolean;
  sortBy?: 'name' | 'price' | 'stock' | 'created' | 'modified';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface AdminConfig {
  siteName: string;
  lowStockThreshold: number;
  autoPublish: boolean;
  emailNotifications: boolean;
  stockAlerts: boolean;
  auditRetention: number; // dias
  sessionTimeout: number; // minutos
}

// Contexto de autenticação
export interface AuthContextType {
  admin: Admin | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  hasPermission: (resource: ResourceType, action: ActionType) => boolean;
  updateProfile: (data: Partial<Admin>) => Promise<void>;
}

// Contexto de produtos administrativos
export interface AdminProductsContextType {
  products: ProductExtended[];
  loading: boolean;
  error: string | null;
  filters: ProductFilter;
  totalCount: number;
  fetchProducts: () => Promise<void>;
  createProduct: (product: Partial<ProductExtended>) => Promise<ProductExtended>;
  updateProduct: (id: number, updates: Partial<ProductExtended>) => Promise<ProductExtended>;
  deleteProduct: (id: number) => Promise<void>;
  publishProduct: (id: number) => Promise<void>;
  unpublishProduct: (id: number) => Promise<void>;
  setFilters: (filters: Partial<ProductFilter>) => void;
  clearFilters: () => void;
}

// Contexto de estoque
export interface StockContextType {
  stockHistory: StockHistory[];
  notifications: AdminNotification[];
  loading: boolean;
  adjustStock: (productId: number, adjustment: StockAdjustment) => Promise<void>;
  batchAdjustStock: (adjustments: StockAdjustment[]) => Promise<void>;
  getStockHistory: (productId?: number) => Promise<StockHistory[]>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  clearAllNotifications: () => Promise<void>;
}

// Utilitários de permissão
export const DEFAULT_PERMISSIONS: Record<AdminRole, Permission[]> = {
  super_admin: [
    { resource: 'products', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'stock', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'orders', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'users', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'reports', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'settings', actions: ['view', 'create', 'edit', 'delete'] },
  ],
  admin: [
    { resource: 'products', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'stock', actions: ['view', 'create', 'edit', 'delete'] },
    { resource: 'orders', actions: ['view', 'edit'] },
    { resource: 'users', actions: ['view'] },
    { resource: 'reports', actions: ['view'] },
  ],
  editor: [
    { resource: 'products', actions: ['view', 'edit'] },
    { resource: 'stock', actions: ['view'] },
    { resource: 'reports', actions: ['view'] },
  ],
  viewer: [
    { resource: 'products', actions: ['view'] },
    { resource: 'stock', actions: ['view'] },
    { resource: 'reports', actions: ['view'] },
  ],
};

// Dados de administradores padrão
export const DEFAULT_ADMINS: Admin[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@bellaaaurora.com',
    firstName: 'Administrador',
    lastName: 'Principal',
    password: 'admin123', // Em produção seria um hash
    role: 'super_admin',
    permissions: DEFAULT_PERMISSIONS.super_admin,
    isActive: true,
    createdAt: new Date('2024-01-01'),
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '2',
    username: 'manager',
    email: 'manager@bellaaaurora.com',
    firstName: 'Gerente',
    lastName: 'Loja',
    password: 'manager123',
    role: 'admin',
    permissions: DEFAULT_PERMISSIONS.admin,
    isActive: true,
    createdAt: new Date('2024-01-15'),
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    id: '3',
    username: 'editor',
    email: 'editor@bellaaaurora.com',
    firstName: 'Editor',
    lastName: 'Produtos',
    password: 'editor123',
    role: 'editor',
    permissions: DEFAULT_PERMISSIONS.editor,
    isActive: true,
    createdAt: new Date('2024-02-01'),
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  },
];

export default {
  Admin,
  AdminSession,
  ProductExtended,
  StockHistory,
  AuditLog,
  AdminNotification,
  DashboardStats,
  DEFAULT_PERMISSIONS,
  DEFAULT_ADMINS,
};

