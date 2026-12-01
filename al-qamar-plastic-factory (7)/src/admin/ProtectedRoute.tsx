import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { localDb } from '../services/localDb';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = localDb.getCurrentUser();
  const location = useLocation();

  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin-login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
