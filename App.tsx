
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';
import HRPage from './pages/HR';
import TransportPage from './pages/Transport';
import MaintenancePage from './pages/Maintenance';
import FinancePage from './pages/Finance';
import InventoryPage from './pages/Inventory';
import AuditPage from './pages/Audit';
import SettingsPage from './pages/Settings';
import DepartmentsPage from './pages/Departments';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('amazing_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Erro ao carregar sessão:", e);
    }
    setIsInitializing(false);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('amazing_user', JSON.stringify(userData));
    showToast("Login realizado com sucesso!");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('amazing_user');
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#e0f2fe] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <HashRouter>
      <div className="relative">
        {toast && (
          <div className="fixed top-6 right-6 z-[100] animate-bounce">
            <div className={`px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 font-semibold border ${
              toast.type === 'success' ? 'bg-green-500 text-white border-green-400' : 'bg-red-500 text-white border-red-400'
            }`}>
              {toast.type === 'success' ? '✅' : '❌'} {toast.message}
            </div>
          </div>
        )}

        <Layout user={user} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/transportes" element={<TransportPage />} />
            <Route path="/rh" element={<HRPage />} />
            <Route path="/departamentos" element={<DepartmentsPage user={user} />} />
            <Route path="/financeiro" element={<FinancePage />} />
            <Route path="/inventario" element={<InventoryPage />} />
            <Route path="/contabilidade" element={<FinancePage />} />
            <Route path="/manutencao" element={<MaintenancePage />} />
            <Route path="/auditoria" element={<AuditPage />} />
            <Route path="/configuracoes" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </div>
    </HashRouter>
  );
};

export default App;