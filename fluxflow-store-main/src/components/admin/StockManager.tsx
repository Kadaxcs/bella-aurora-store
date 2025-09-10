import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Package, 
  Plus, 
  Minus, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  TrendingDown,
  Search,
  Filter,
  Download,
  Upload,
  History,
  Settings
} from 'lucide-react';
import { stockService } from '@/services/stockService';
import { StockItem, StockMovement, StockAlert, getStockStatus, calculateAvailableStock } from '@/types/stock';

interface StockManagerProps {
  onProductEdit?: (productId: string) => void;
}

export const StockManager: React.FC<StockManagerProps> = ({ onProductEdit }) => {
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'low_stock' | 'out_of_stock' | 'in_stock'>('all');
  const [showMovements, setShowMovements] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [adjustmentMode, setAdjustmentMode] = useState<{ productId: string; type: 'add' | 'remove' | 'set' } | null>(null);
  const [adjustmentQuantity, setAdjustmentQuantity] = useState<number>(0);
  const [adjustmentReason, setAdjustmentReason] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    stockService.initializeDefaultData();
    setStockItems(stockService.getAllStockItems());
    setAlerts(stockService.getActiveAlerts());
    setMovements(stockService.getAllStockMovements().slice(0, 50)); // Últimos 50 movimentos
  };

  const filteredItems = stockItems.filter(item => {
    const matchesSearch = item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    switch (selectedFilter) {
      case 'low_stock':
        return getStockStatus(item) === 'LOW_STOCK';
      case 'out_of_stock':
        return getStockStatus(item) === 'OUT_OF_STOCK';
      case 'in_stock':
        return getStockStatus(item) === 'IN_STOCK';
      default:
        return true;
    }
  });

  const handleStockAdjustment = (productId: string, type: 'add' | 'remove' | 'set') => {
    setAdjustmentMode({ productId, type });
    setAdjustmentQuantity(0);
    setAdjustmentReason('');
  };

  const executeStockAdjustment = () => {
    if (!adjustmentMode || !adjustmentReason.trim()) return;

    const { productId, type } = adjustmentMode;
    let movementType: StockMovement['type'];
    let quantity = adjustmentQuantity;

    switch (type) {
      case 'add':
        movementType = 'IN';
        break;
      case 'remove':
        movementType = 'OUT';
        break;
      case 'set':
        movementType = 'ADJUSTMENT';
        break;
    }

    const success = stockService.updateStock(
      productId,
      quantity,
      movementType,
      adjustmentReason,
      'admin-1', // ID do admin atual
      'Administrador', // Nome do admin atual
      undefined,
      `Ajuste manual via painel administrativo`
    );

    if (success) {
      loadData();
      setAdjustmentMode(null);
      setAdjustmentQuantity(0);
      setAdjustmentReason('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'IN_STOCK':
        return 'bg-green-100 text-green-800';
      case 'LOW_STOCK':
        return 'bg-yellow-100 text-yellow-800';
      case 'OUT_OF_STOCK':
        return 'bg-red-100 text-red-800';
      case 'UNLIMITED':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'IN_STOCK':
        return 'Em Estoque';
      case 'LOW_STOCK':
        return 'Estoque Baixo';
      case 'OUT_OF_STOCK':
        return 'Sem Estoque';
      case 'UNLIMITED':
        return 'Ilimitado';
      default:
        return 'Desconhecido';
    }
  };

  const exportStockData = () => {
    const csvContent = stockService.exportToCSV();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `estoque_bella_aurora_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestão de Estoque</h2>
          <p className="text-gray-600">Controle avançado de estoque da Bella Aurora</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportStockData}>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline">
            <Upload className="h-4 w-4 mr-2" />
            Importar
          </Button>
          <Button 
            variant="outline"
            onClick={() => setShowMovements(!showMovements)}
          >
            <History className="h-4 w-4 mr-2" />
            Histórico
          </Button>
        </div>
      </div>

      {/* Alertas */}
      {alerts.length > 0 && (
        <Alert className="border-yellow-200 bg-yellow-50">
          <AlertTriangle className="h-4 w-4 text-yellow-600" />
          <AlertDescription>
            <div className="flex items-center justify-between">
              <span>Você tem {alerts.length} alerta(s) de estoque pendente(s)</span>
              <Button variant="link" className="text-yellow-700 p-0 h-auto">
                Ver todos
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Filtros e Busca */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar por nome ou SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value as any)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="all">Todos os produtos</option>
                <option value="in_stock">Em estoque</option>
                <option value="low_stock">Estoque baixo</option>
                <option value="out_of_stock">Sem estoque</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Produtos */}
      <div className="grid gap-4">
        {filteredItems.map((item) => {
          const status = getStockStatus(item);
          const available = calculateAvailableStock(item);
          
          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">{item.productName}</h3>
                      <Badge className={getStatusColor(status)}>
                        {getStatusLabel(status)}
                      </Badge>
                      {item.reservedStock > 0 && (
                        <Badge variant="outline" className="text-orange-600 border-orange-200">
                          {item.reservedStock} reservado
                        </Badge>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">SKU:</span> {item.sku}
                      </div>
                      <div>
                        <span className="font-medium">Estoque Total:</span> {item.currentStock}
                      </div>
                      <div>
                        <span className="font-medium">Disponível:</span> {available}
                      </div>
                      <div>
                        <span className="font-medium">Mín/Máx:</span> {item.minStockLevel}/{item.maxStockLevel}
                      </div>
                    </div>

                    {item.location && (
                      <div className="mt-2 text-sm text-gray-600">
                        <span className="font-medium">Localização:</span> {item.location}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStockAdjustment(item.productId, 'add')}
                      className="text-green-600 hover:text-green-700"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStockAdjustment(item.productId, 'remove')}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleStockAdjustment(item.productId, 'set')}
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                    {onProductEdit && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onProductEdit(item.productId)}
                      >
                        Editar
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Modal de Ajuste de Estoque */}
      {adjustmentMode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader>
              <CardTitle>
                {adjustmentMode.type === 'add' && 'Adicionar ao Estoque'}
                {adjustmentMode.type === 'remove' && 'Remover do Estoque'}
                {adjustmentMode.type === 'set' && 'Definir Estoque'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="quantity">
                  {adjustmentMode.type === 'set' ? 'Nova Quantidade' : 'Quantidade'}
                </Label>
                <Input
                  id="quantity"
                  type="number"
                  min="0"
                  value={adjustmentQuantity}
                  onChange={(e) => setAdjustmentQuantity(parseInt(e.target.value) || 0)}
                  placeholder="0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Motivo *</Label>
                <Input
                  id="reason"
                  value={adjustmentReason}
                  onChange={(e) => setAdjustmentReason(e.target.value)}
                  placeholder="Ex: Reposição de estoque, Produto danificado..."
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setAdjustmentMode(null)}
                >
                  Cancelar
                </Button>
                <Button
                  onClick={executeStockAdjustment}
                  disabled={!adjustmentReason.trim()}
                  className="bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600"
                >
                  Confirmar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Histórico de Movimentos */}
      {showMovements && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Histórico de Movimentos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {movements.slice(0, 10).map((movement) => (
                <div key={movement.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      movement.type === 'IN' ? 'bg-green-100 text-green-600' :
                      movement.type === 'OUT' ? 'bg-red-100 text-red-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {movement.type === 'IN' ? <TrendingUp className="h-4 w-4" /> :
                       movement.type === 'OUT' ? <TrendingDown className="h-4 w-4" /> :
                       <Settings className="h-4 w-4" />}
                    </div>
                    <div>
                      <div className="font-medium">{movement.productName}</div>
                      <div className="text-sm text-gray-600">
                        {movement.reason} • {movement.adminName}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">
                      {movement.type === 'IN' ? '+' : movement.type === 'OUT' ? '-' : '='}{movement.quantity}
                    </div>
                    <div className="text-sm text-gray-600">
                      {new Date(movement.timestamp).toLocaleDateString('pt-BR')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StockManager;

