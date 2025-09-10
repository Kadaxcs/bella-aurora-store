import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Bell,
  BellRing,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  Settings,
  Mail,
  Smartphone,
  Clock,
  Filter,
  MarkAsRead,
  Trash2,
  Volume2,
  VolumeX
} from 'lucide-react';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  category: 'stock' | 'orders' | 'system' | 'products';
  actionUrl?: string;
  actionLabel?: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  pushNotifications: boolean;
  soundEnabled: boolean;
  stockAlerts: boolean;
  orderAlerts: boolean;
  systemAlerts: boolean;
  productAlerts: boolean;
  lowStockThreshold: number;
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
}

export const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    pushNotifications: true,
    soundEnabled: true,
    stockAlerts: true,
    orderAlerts: true,
    systemAlerts: true,
    productAlerts: true,
    lowStockThreshold: 10,
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '08:00'
    }
  });
  const [filter, setFilter] = useState<'all' | 'unread' | 'stock' | 'orders' | 'system'>('all');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    loadNotifications();
    loadSettings();
    
    // Simular notificações em tempo real
    const interval = setInterval(() => {
      generateRandomNotification();
    }, 30000); // A cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  const loadNotifications = () => {
    // Carregar notificações do localStorage ou API
    const savedNotifications = localStorage.getItem('bella_aurora_notifications');
    if (savedNotifications) {
      const parsed = JSON.parse(savedNotifications).map((n: any) => ({
        ...n,
        timestamp: new Date(n.timestamp)
      }));
      setNotifications(parsed);
    } else {
      // Notificações de exemplo
      const exampleNotifications: Notification[] = [
        {
          id: '1',
          type: 'warning',
          title: 'Estoque Baixo',
          message: 'Brincos Pérola Clássicos com apenas 8 unidades em estoque',
          timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 min atrás
          isRead: false,
          priority: 'high',
          category: 'stock',
          actionUrl: '/admin/estoque',
          actionLabel: 'Ver Estoque'
        },
        {
          id: '2',
          type: 'error',
          title: 'Produto Sem Estoque',
          message: 'Pulseira Charm Personalizada está fora de estoque',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2h atrás
          isRead: false,
          priority: 'high',
          category: 'stock',
          actionUrl: '/admin/produtos',
          actionLabel: 'Gerenciar Produto'
        },
        {
          id: '3',
          type: 'success',
          title: 'Produto Atualizado',
          message: 'Anel Solitário Dourado foi atualizado com sucesso',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4h atrás
          isRead: true,
          priority: 'low',
          category: 'products'
        },
        {
          id: '4',
          type: 'info',
          title: 'Backup Realizado',
          message: 'Backup automático dos dados foi concluído',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 dia atrás
          isRead: true,
          priority: 'low',
          category: 'system'
        }
      ];
      setNotifications(exampleNotifications);
      localStorage.setItem('bella_aurora_notifications', JSON.stringify(exampleNotifications));
    }
  };

  const loadSettings = () => {
    const savedSettings = localStorage.getItem('bella_aurora_notification_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  };

  const saveSettings = (newSettings: NotificationSettings) => {
    setSettings(newSettings);
    localStorage.setItem('bella_aurora_notification_settings', JSON.stringify(newSettings));
  };

  const generateRandomNotification = () => {
    const types: Notification['type'][] = ['info', 'warning', 'success'];
    const categories: Notification['category'][] = ['stock', 'orders', 'system', 'products'];
    const priorities: Notification['priority'][] = ['low', 'medium', 'high'];

    const messages = {
      stock: [
        'Novo produto adicionado ao estoque',
        'Estoque de produto foi atualizado',
        'Alerta de reposição necessária'
      ],
      orders: [
        'Novo pedido recebido',
        'Pedido foi processado',
        'Pagamento confirmado'
      ],
      system: [
        'Sistema atualizado com sucesso',
        'Backup automático concluído',
        'Manutenção programada'
      ],
      products: [
        'Produto foi publicado',
        'Descrição de produto atualizada',
        'Nova categoria criada'
      ]
    };

    const type = types[Math.floor(Math.random() * types.length)];
    const category = categories[Math.floor(Math.random() * categories.length)];
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const message = messages[category][Math.floor(Math.random() * messages[category].length)];

    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      type,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} - ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      message,
      timestamp: new Date(),
      isRead: false,
      priority,
      category
    };

    setNotifications(prev => [newNotification, ...prev]);
    
    // Salvar no localStorage
    const updated = [newNotification, ...notifications];
    localStorage.setItem('bella_aurora_notifications', JSON.stringify(updated));

    // Tocar som se habilitado
    if (settings.soundEnabled) {
      playNotificationSound();
    }
  };

  const playNotificationSound = () => {
    // Simular som de notificação
    console.log('🔔 Notification sound played');
  };

  const markAsRead = (id: string) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, isRead: true } : n
    );
    setNotifications(updated);
    localStorage.setItem('bella_aurora_notifications', JSON.stringify(updated));
  };

  const markAllAsRead = () => {
    const updated = notifications.map(n => ({ ...n, isRead: true }));
    setNotifications(updated);
    localStorage.setItem('bella_aurora_notifications', JSON.stringify(updated));
  };

  const deleteNotification = (id: string) => {
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('bella_aurora_notifications', JSON.stringify(updated));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    localStorage.removeItem('bella_aurora_notifications');
  };

  const filteredNotifications = notifications.filter(notification => {
    switch (filter) {
      case 'unread':
        return !notification.isRead;
      case 'stock':
        return notification.category === 'stock';
      case 'orders':
        return notification.category === 'orders';
      case 'system':
        return notification.category === 'system';
      default:
        return true;
    }
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'error':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getPriorityColor = (priority: Notification['priority']) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      default:
        return 'border-l-blue-500';
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes}m atrás`;
    } else if (hours < 24) {
      return `${hours}h atrás`;
    } else {
      return `${days}d atrás`;
    }
  };

  if (showSettings) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Configurações de Notificação</h2>
          <Button variant="outline" onClick={() => setShowSettings(false)}>
            <X className="h-4 w-4 mr-2" />
            Fechar
          </Button>
        </div>

        <div className="grid gap-6">
          {/* Configurações Gerais */}
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <Label>Notificações por Email</Label>
                </div>
                <Switch
                  checked={settings.emailNotifications}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, emailNotifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  <Label>Notificações Push</Label>
                </div>
                <Switch
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, pushNotifications: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  <Label>Som das Notificações</Label>
                </div>
                <Switch
                  checked={settings.soundEnabled}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, soundEnabled: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>

          {/* Tipos de Notificação */}
          <Card>
            <CardHeader>
              <CardTitle>Tipos de Notificação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Alertas de Estoque</Label>
                <Switch
                  checked={settings.stockAlerts}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, stockAlerts: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Alertas de Pedidos</Label>
                <Switch
                  checked={settings.orderAlerts}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, orderAlerts: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Alertas do Sistema</Label>
                <Switch
                  checked={settings.systemAlerts}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, systemAlerts: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <Label>Alertas de Produtos</Label>
                <Switch
                  checked={settings.productAlerts}
                  onCheckedChange={(checked) => 
                    saveSettings({ ...settings, productAlerts: checked })
                  }
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="h-6 w-6" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-red-500">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div>
            <h2 className="text-2xl font-bold">Central de Notificações</h2>
            <p className="text-gray-600">
              {unreadCount > 0 ? `${unreadCount} notificação(ões) não lida(s)` : 'Todas as notificações foram lidas'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setShowSettings(true)}>
            <Settings className="h-4 w-4 mr-2" />
            Configurações
          </Button>
          {unreadCount > 0 && (
            <Button variant="outline" onClick={markAllAsRead}>
              <MarkAsRead className="h-4 w-4 mr-2" />
              Marcar Todas como Lidas
            </Button>
          )}
          <Button variant="outline" onClick={clearAllNotifications}>
            <Trash2 className="h-4 w-4 mr-2" />
            Limpar Todas
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              size="sm"
            >
              Todas ({notifications.length})
            </Button>
            <Button
              variant={filter === 'unread' ? 'default' : 'outline'}
              onClick={() => setFilter('unread')}
              size="sm"
            >
              Não Lidas ({unreadCount})
            </Button>
            <Button
              variant={filter === 'stock' ? 'default' : 'outline'}
              onClick={() => setFilter('stock')}
              size="sm"
            >
              Estoque
            </Button>
            <Button
              variant={filter === 'orders' ? 'default' : 'outline'}
              onClick={() => setFilter('orders')}
              size="sm"
            >
              Pedidos
            </Button>
            <Button
              variant={filter === 'system' ? 'default' : 'outline'}
              onClick={() => setFilter('system')}
              size="sm"
            >
              Sistema
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Notificações */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center">
              <Bell className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">Nenhuma notificação encontrada</p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => (
            <Card
              key={notification.id}
              className={`border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.isRead ? 'bg-blue-50' : ''
              } hover:shadow-md transition-shadow`}
            >
              <CardContent className="pt-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{notification.title}</h4>
                        {!notification.isRead && (
                          <Badge variant="secondary" className="text-xs">
                            Nova
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          {notification.category}
                        </Badge>
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{notification.message}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {formatTimestamp(notification.timestamp)}
                        </span>
                        <span>Prioridade: {notification.priority}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    {notification.actionUrl && (
                      <Button size="sm" variant="outline">
                        {notification.actionLabel || 'Ver'}
                      </Button>
                    )}
                    {!notification.isRead && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationCenter;

