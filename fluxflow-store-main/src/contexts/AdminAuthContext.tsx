import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Admin, AuthContextType, ResourceType, ActionType, DEFAULT_ADMINS, AuditLog } from '@/types/admin';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AdminAuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Inicializar dados padrão no localStorage se não existirem
  useEffect(() => {
    const initializeData = () => {
      // Inicializar administradores padrão
      if (!localStorage.getItem('bella_aurora_admins')) {
        localStorage.setItem('bella_aurora_admins', JSON.stringify(DEFAULT_ADMINS));
      }

      // Inicializar logs de auditoria
      if (!localStorage.getItem('bella_aurora_audit_logs')) {
        localStorage.setItem('bella_aurora_audit_logs', JSON.stringify([]));
      }

      // Verificar sessão existente
      const savedSession = localStorage.getItem('bella_aurora_admin_session');
      if (savedSession) {
        try {
          const session = JSON.parse(savedSession);
          const expiresAt = new Date(session.expiresAt);
          
          if (expiresAt > new Date()) {
            setAdmin(session.admin);
            setIsAuthenticated(true);
          } else {
            localStorage.removeItem('bella_aurora_admin_session');
          }
        } catch (error) {
          console.error('Erro ao recuperar sessão:', error);
          localStorage.removeItem('bella_aurora_admin_session');
        }
      }
    };

    initializeData();
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const adminsData = localStorage.getItem('bella_aurora_admins');
      if (!adminsData) return false;

      const admins: Admin[] = JSON.parse(adminsData);
      const foundAdmin = admins.find(
        (a) => (a.username === username || a.email === username) && a.password === password && a.isActive
      );

      if (foundAdmin) {
        // Atualizar último login
        foundAdmin.lastLogin = new Date();
        const updatedAdmins = admins.map(a => a.id === foundAdmin.id ? foundAdmin : a);
        localStorage.setItem('bella_aurora_admins', JSON.stringify(updatedAdmins));

        // Criar sessão
        const session = {
          admin: foundAdmin,
          token: generateToken(),
          expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000), // 8 horas
        };

        localStorage.setItem('bella_aurora_admin_session', JSON.stringify(session));
        setAdmin(foundAdmin);
        setIsAuthenticated(true);

        // Log de auditoria
        await logAction('login', 'users', foundAdmin.id, {
          username: foundAdmin.username,
          timestamp: new Date(),
        });

        return true;
      }

      return false;
    } catch (error) {
      console.error('Erro no login:', error);
      return false;
    }
  };

  const logout = async () => {
    if (admin) {
      // Log de auditoria
      await logAction('logout', 'users', admin.id, {
        username: admin.username,
        timestamp: new Date(),
      });
    }

    localStorage.removeItem('bella_aurora_admin_session');
    setAdmin(null);
    setIsAuthenticated(false);
  };

  const hasPermission = (resource: ResourceType, action: ActionType): boolean => {
    if (!admin || !isAuthenticated) return false;

    // Super admin tem acesso total
    if (admin.role === 'super_admin') return true;

    // Verificar permissões específicas
    const permission = admin.permissions.find(p => p.resource === resource);
    return permission ? permission.actions.includes(action) : false;
  };

  const updateProfile = async (data: Partial<Admin>): Promise<void> => {
    if (!admin) throw new Error('Usuário não autenticado');

    try {
      const adminsData = localStorage.getItem('bella_aurora_admins');
      if (!adminsData) throw new Error('Dados de administradores não encontrados');

      const admins: Admin[] = JSON.parse(adminsData);
      const updatedAdmin = { ...admin, ...data };
      const updatedAdmins = admins.map(a => a.id === admin.id ? updatedAdmin : a);

      localStorage.setItem('bella_aurora_admins', JSON.stringify(updatedAdmins));
      
      // Atualizar sessão
      const session = JSON.parse(localStorage.getItem('bella_aurora_admin_session') || '{}');
      session.admin = updatedAdmin;
      localStorage.setItem('bella_aurora_admin_session', JSON.stringify(session));

      setAdmin(updatedAdmin);

      // Log de auditoria
      await logAction('update_profile', 'users', admin.id, {
        changes: data,
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      throw error;
    }
  };

  const logAction = async (
    action: string,
    resource: ResourceType,
    resourceId?: string,
    details?: Record<string, any>
  ): Promise<void> => {
    if (!admin) return;

    try {
      const auditLog: AuditLog = {
        id: generateId(),
        adminId: admin.id,
        adminName: `${admin.firstName} ${admin.lastName}`,
        action,
        resource,
        resourceId,
        details: details || {},
        timestamp: new Date(),
        ipAddress: '127.0.0.1', // Simulado
        userAgent: navigator.userAgent,
      };

      const logsData = localStorage.getItem('bella_aurora_audit_logs');
      const logs: AuditLog[] = logsData ? JSON.parse(logsData) : [];
      logs.unshift(auditLog); // Adicionar no início

      // Manter apenas os últimos 1000 logs
      if (logs.length > 1000) {
        logs.splice(1000);
      }

      localStorage.setItem('bella_aurora_audit_logs', JSON.stringify(logs));
    } catch (error) {
      console.error('Erro ao registrar log de auditoria:', error);
    }
  };

  const generateToken = (): string => {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  };

  const generateId = (): string => {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  };

  const value: AuthContextType = {
    admin,
    isAuthenticated,
    login,
    logout,
    hasPermission,
    updateProfile,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAdminAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth deve ser usado dentro de um AdminAuthProvider');
  }
  return context;
};

// Hook para verificar permissões
export const usePermission = (resource: ResourceType, action: ActionType): boolean => {
  const { hasPermission } = useAdminAuth();
  return hasPermission(resource, action);
};

// Hook para logs de auditoria
export const useAuditLog = () => {
  const { admin } = useAdminAuth();

  const logAction = async (
    action: string,
    resource: ResourceType,
    resourceId?: string,
    details?: Record<string, any>
  ): Promise<void> => {
    if (!admin) return;

    try {
      const auditLog: AuditLog = {
        id: Date.now().toString(36) + Math.random().toString(36).substring(2),
        adminId: admin.id,
        adminName: `${admin.firstName} ${admin.lastName}`,
        action,
        resource,
        resourceId,
        details: details || {},
        timestamp: new Date(),
        ipAddress: '127.0.0.1',
        userAgent: navigator.userAgent,
      };

      const logsData = localStorage.getItem('bella_aurora_audit_logs');
      const logs: AuditLog[] = logsData ? JSON.parse(logsData) : [];
      logs.unshift(auditLog);

      if (logs.length > 1000) {
        logs.splice(1000);
      }

      localStorage.setItem('bella_aurora_audit_logs', JSON.stringify(logs));
    } catch (error) {
      console.error('Erro ao registrar log:', error);
    }
  };

  const getLogs = (limit?: number): AuditLog[] => {
    try {
      const logsData = localStorage.getItem('bella_aurora_audit_logs');
      const logs: AuditLog[] = logsData ? JSON.parse(logsData) : [];
      return limit ? logs.slice(0, limit) : logs;
    } catch (error) {
      console.error('Erro ao recuperar logs:', error);
      return [];
    }
  };

  return { logAction, getLogs };
};

