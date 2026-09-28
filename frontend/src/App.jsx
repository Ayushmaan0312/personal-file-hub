import React from 'react';
import { ToastProvider } from './components/Toasts/ToastContext';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { useAuth, AuthProvider } from './hooks/useAuth';

function MainApp() {
  const { authenticated, logout } = useAuth();

  if (!authenticated) {
    return <Login />;
  }

  return <Dashboard onLogout={logout} />;
}

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <MainApp />
      </AuthProvider>
    </ToastProvider>
  );
}
