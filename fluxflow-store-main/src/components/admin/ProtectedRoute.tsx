import React, { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '@/contexts/AdminAuthContext';
import { ResourceType, ActionType } from '@/types/admin';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, Lock } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAuth?: boolean;
  resource?: ResourceType;
  action?: ActionType;
  fallback?: ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAuth = true,
  resource,
  action,
  fallback,
}) => {
  const { isAuthenticated, hasPermission } = useAdminAuth();
  const location = useLocation();

  // Se não requer autenticação, renderizar diretamente
  if (!requireAuth) {
    return <>{children}</>;
  }

  // Se não está autenticado, redirecionar para login
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/admin/login" 
        state={{ from: location.pathname }} 
        replace 
      />
    );
  }

  // Se requer permissão específica, verificar
  if (resource && action) {
    if (!hasPermission(resource, action)) {
      if (fallback) {
        return <>{fallback}</>;
      }

      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="max-w-md w-full">
            <Alert className="border-red-200 bg-red-50">
              <Lock className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                <div className="font-semibold mb-2">Acesso Negado</div>
                <p className="text-sm">
                  Você não tem permissão para acessar esta página. 
                  Entre em contato com o administrador se acredita que isso é um erro.
                </p>
              </AlertDescription>
            </Alert>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
};

// Componente para proteger elementos específicos
interface PermissionGuardProps {
  resource: ResourceType;
  action: ActionType;
  children: ReactNode;
  fallback?: ReactNode;
  showFallback?: boolean;
}

export const PermissionGuard: React.FC<PermissionGuardProps> = ({
  resource,
  action,
  children,
  fallback,
  showFallback = false,
}) => {
  const { hasPermission } = useAdminAuth();

  if (!hasPermission(resource, action)) {
    if (showFallback && fallback) {
      return <>{fallback}</>;
    }
    return null;
  }

  return <>{children}</>;
};

// Hook para verificar múltiplas permissões
export const usePermissions = () => {
  const { hasPermission } = useAdminAuth();

  const canView = (resource: ResourceType) => hasPermission(resource, 'view');
  const canCreate = (resource: ResourceType) => hasPermission(resource, 'create');
  const canEdit = (resource: ResourceType) => hasPermission(resource, 'edit');
  const canDelete = (resource: ResourceType) => hasPermission(resource, 'delete');

  const hasAnyPermission = (resource: ResourceType, actions: ActionType[]) => {
    return actions.some(action => hasPermission(resource, action));
  };

  const hasAllPermissions = (resource: ResourceType, actions: ActionType[]) => {
    return actions.every(action => hasPermission(resource, action));
  };

  return {
    canView,
    canCreate,
    canEdit,
    canDelete,
    hasAnyPermission,
    hasAllPermissions,
    hasPermission,
  };
};

// Componente de loading para rotas protegidas
export const AdminRouteLoader: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto mb-4"></div>
        <div className="flex items-center gap-2 text-slate-600">
          <Shield className="h-4 w-4" />
          <span className="font-medium">Verificando permissões...</span>
        </div>
      </div>
    </div>
  );
};

export default ProtectedRoute;

