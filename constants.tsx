
import React from 'react';
import { 
  LayoutDashboard, 
  Truck, 
  Users, 
  Wallet, 
  Package, 
  BookOpen, 
  Wrench, 
  ShieldCheck,
  LogOut,
  Bell,
  Search,
  Plus,
  FileText,
  Download,
  Trash2,
  Edit,
  Eye,
  Settings,
  Layers
} from 'lucide-react';

export const COLORS = {
  primary: 'bg-yellow-500',
  primaryHover: 'hover:bg-yellow-600',
  secondary: 'bg-zinc-900',
  sidebar: 'bg-zinc-800',
  card: 'bg-white',
  textMain: 'text-zinc-900',
  textLight: 'text-zinc-100',
  accent: 'text-yellow-500'
};

export const MENU_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
  { id: 'transportes', label: 'Transportes', icon: <Truck size={20} />, path: '/transportes' },
  { id: 'rh', label: 'RH', icon: <Users size={20} />, path: '/rh' },
  { id: 'departamentos', label: 'Departamentos', icon: <Layers size={20} />, path: '/departamentos' },
  { id: 'financeiro', label: 'Financeiro', icon: <Wallet size={20} />, path: '/financeiro' },
  { id: 'inventario', label: 'Inventário', icon: <Package size={20} />, path: '/inventario' },
  { id: 'contabilidade', label: 'Contabilidade', icon: <BookOpen size={20} />, path: '/contabilidade' },
  { id: 'manutencao', label: 'Manutenção', icon: <Wrench size={20} />, path: '/manutencao' },
  { id: 'auditoria', label: 'Auditoria', icon: <ShieldCheck size={20} />, path: '/auditoria' },
  { id: 'configuracoes', label: 'Configurações', icon: <Settings size={20} />, path: '/configuracoes' },
];

export const formatAOA = (value: number) => {
  return new Intl.NumberFormat('pt-AO', {
    style: 'currency',
    currency: 'AOA',
  }).format(value);
};

export { 
  Plus, Search, Bell, LogOut, FileText, Download, Trash2, Edit, Eye 
};
