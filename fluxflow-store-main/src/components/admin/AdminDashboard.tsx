import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import {
  Package,
  DollarSign,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Users,
  ShoppingCart,
  Eye,
  Calendar,
  Download,
  RefreshCw,
  Star,
  Heart,
  Zap
} from 'lucide-react';
import { stockService } from '@/services/stockService';
import { StockSummary, StockAlert } from '@/types/stock';

interface DashboardMetrics {
  totalProducts: number;
  totalValue: number;
  lowStockAlerts: number;
  outOfStockProducts: number;
  totalMovementsToday: number;
  averageStockValue: number;
  topSellingCategories: Array<{ name: string; value: number; color: string }>;
  stockMovementTrend: Array<{ date: string; in: number; out: number; adjustment: number }>;
  productsByStatus: Array<{ status: string; count: number; color: string }>;
  monthlyStockValue: Array<{ month: string; value: number }>;
}

export const AdminDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  useEffect(() => {
    loadDashboardData();
  }, [selectedPeriod]);

  const loadDashboardData = async () => {
    setLoading(true);
    
    try {
      // Inicializar dados se necessário
      stockService.initializeDefaultData();
      
      // Obter dados do estoque
      const stockSummary = stockService.getStockSummary();
      const stockAlerts = stockService.getActiveAlerts();
      const stockItems = stockService.getAllStockItems();
      const movements = stockService.getAllStockMovements();

      // Calcular métricas
      const totalValue = stockItems.reduce((sum, item) => 
        sum + (item.currentStock * item.costPrice), 0
      );

      const averageStockValue = stockItems.length > 0 ? totalValue / stockItems.length : 0;

      // Dados para gráficos
      const topSellingCategories = [
        { name: 'Anéis', value: 35, color: '#F59E0B' },
        { name: 'Brincos', value: 25, color: '#EF4444' },
        { name: 'Colares', value: 20, color: '#8B5CF6' },
        { name: 'Pulseiras', value: 15, color: '#10B981' },
        { name: 'Conjuntos', value: 5, color: '#F97316' }
      ];

      const stockMovementTrend = generateMovementTrend(selectedPeriod);
      
      const productsByStatus = [
        { status: 'Em Estoque', count: stockSummary.inStockProducts, color: '#10B981' },
        { status: 'Estoque Baixo', count: stockSummary.lowStockProducts, color: '#F59E0B' },
        { status: 'Sem Estoque', count: stockSummary.outOfStockProducts, color: '#EF4444' },
        { status: 'Ilimitado', count: stockSummary.unlimitedStockProducts, color: '#3B82F6' }
      ];

      const monthlyStockValue = generateMonthlyStockValue();

      setMetrics({
        totalProducts: stockSummary.totalProducts,
        totalValue: stockSummary.totalValue,
        lowStockAlerts: stockSummary.alertsCount,
        outOfStockProducts: stockSummary.outOfStockProducts,
        totalMovementsToday: stockSummary.totalMovementsToday,
        averageStockValue,
        topSellingCategories,
        stockMovementTrend,
        productsByStatus,
        monthlyStockValue
      });

      setAlerts(stockAlerts);
    } catch (error) {
      console.error('Erro ao carregar dados do dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateMovementTrend = (period: string) => {
    const days = period === '7d' ? 7 : period === '30d' ? 30 : 90;
    const data = [];
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }),
        in: Math.floor(Math.random() * 20) + 5,
        out: Math.floor(Math.random() * 15) + 3,
        adjustment: Math.floor(Math.random() * 5)
      });
    }
    
    return data;
  };

  const generateMonthlyStockValue = () => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return months.map(month => ({
      month,
      value: Math.floor(Math.random() * 50000) + 30000
    }));
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value);
  };

  const MetricCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: { value: number; isPositive: boolean };
    color?: string;
  }> = ({ title, value, icon, trend, color = 'bg-gradient-to-r from-amber-500 to-rose-500' }) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
            {trend && (
              <div className={`flex items-center mt-1 text-sm ${
                trend.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend.isPositive ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                {Math.abs(trend.value)}%
              </div>
            )}
          </div>
          <div className={`p-3 rounded-full ${color}`}>
            <div className="text-white">
              {icon}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Bella Aurora</h1>
          <p className="text-gray-600">Visão geral do seu negócio de joias e semi-joias</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="7d">Últimos 7 dias</option>
            <option value="30d">Últimos 30 dias</option>
            <option value="90d">Últimos 90 dias</option>
          </select>
          <Button onClick={loadDashboardData} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Atualizar
          </Button>
          <Button className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600">
            <Download className="h-4 w-4 mr-2" />
            Exportar Relatório
          </Button>
        </div>
      </div>

      {/* Alertas */}
      {alerts.length > 0 && (
        <Alert className="border-yellow-200 bg-yellow-50">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription>
            <div className="flex items-center justify-between">
              <span>
                <strong>{alerts.length} alerta(s) de estoque:</strong>{' '}
                {alerts.slice(0, 2).map(alert => alert.productName).join(', ')}
                {alerts.length > 2 && ` e mais ${alerts.length - 2}`}
              </span>
              <Button variant="link" className="text-yellow-700 p-0 h-auto">
                Ver todos
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total de Produtos"
          value={metrics?.totalProducts || 0}
          icon={<Package className="h-6 w-6" />}
          trend={{ value: 12, isPositive: true }}
        />
        <MetricCard
          title="Valor do Estoque"
          value={formatCurrency(metrics?.totalValue || 0)}
          icon={<DollarSign className="h-6 w-6" />}
          trend={{ value: 8, isPositive: true }}
          color="bg-gradient-to-r from-green-500 to-emerald-500"
        />
        <MetricCard
          title="Alertas de Estoque"
          value={metrics?.lowStockAlerts || 0}
          icon={<AlertTriangle className="h-6 w-6" />}
          trend={{ value: 5, isPositive: false }}
          color="bg-gradient-to-r from-yellow-500 to-orange-500"
        />
        <MetricCard
          title="Movimentos Hoje"
          value={metrics?.totalMovementsToday || 0}
          icon={<TrendingUp className="h-6 w-6" />}
          trend={{ value: 15, isPositive: true }}
          color="bg-gradient-to-r from-blue-500 to-purple-500"
        />
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Movimentação de Estoque */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Movimentação de Estoque
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={metrics?.stockMovementTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="in"
                  stackId="1"
                  stroke="#10B981"
                  fill="#10B981"
                  fillOpacity={0.6}
                  name="Entradas"
                />
                <Area
                  type="monotone"
                  dataKey="out"
                  stackId="1"
                  stroke="#EF4444"
                  fill="#EF4444"
                  fillOpacity={0.6}
                  name="Saídas"
                />
                <Area
                  type="monotone"
                  dataKey="adjustment"
                  stackId="1"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.6}
                  name="Ajustes"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status dos Produtos */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Status dos Produtos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={metrics?.productsByStatus}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, count }) => `${status}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {metrics?.productsByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Categorias Mais Vendidas */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Categorias Mais Populares
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={metrics?.topSellingCategories}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Evolução do Valor do Estoque */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Evolução do Valor do Estoque
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={metrics?.monthlyStockValue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Resumo de Ações Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-amber-500 to-rose-500 rounded-full">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Adicionar Produto</h3>
                <p className="text-sm text-gray-600">Cadastrar nova joia ou semi-joia</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Gerenciar Estoque</h3>
                <p className="text-sm text-gray-600">Controlar quantidades e movimentações</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
                <BarChart className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold">Ver Relatórios</h3>
                <p className="text-sm text-gray-600">Análises detalhadas de vendas</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

