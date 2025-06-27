
import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useKeycloakAuth } from '@/hooks/useKeycloakAuth';
import LoadingSpinner from '@/components/LoadingSpinner';

interface RoleProtectedRouteProps {
  children: ReactNode;
  allowedRoles: string[];
}

export const RoleProtectedRoute = ({ children, allowedRoles }: RoleProtectedRouteProps) => {
  const { user, isLoading, hasRole } = useKeycloakAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#121212] flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Vérifier si l'utilisateur a l'un des rôles autorisés
  const hasRequiredRole = allowedRoles.some(role => hasRole(role));
  
  if (!hasRequiredRole) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
};
