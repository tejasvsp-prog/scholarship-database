import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useStore } from '../store';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useStore();
  const location = useLocation();
  if (!user) {
    return <Navigate to={`/signin?next=${encodeURIComponent(location.pathname)}`} replace />;
  }
  return <>{children}</>;
}
