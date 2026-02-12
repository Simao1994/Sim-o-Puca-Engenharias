
import React, { useState, useEffect } from 'react';
import { Shield, UserPlus, Trash2, AlertCircle, Database, Download, HardDrive, RefreshCw } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';

const SettingsPage: React.FC = () => {
  const [dbStats, setDbStats] = useState<{key: string, size: string}[]>([]);
  
  const roles = [
    { value: 'admin', label: 'Administrador (Acesso Total)' },
    { value: 'hr', label: 'Gestor de RH' },
    { value: 'finance', label: 'Financeiro' },
    { value: 'manager', label: 'Gestor de Frota' },
  ];

  const keys = [
    'amazing_funcionarios', 
    'amazing_departamentos', 
    'amazing_motoqueiros', 
    'amazing_notas', 
    'amazing_manutencao', 
    'amazing_inventario',
    'amazing_municipios',
    'amazing_grupos_frota',
    'amazing_user'
  ];

  const updateStats = () => {
    const stats = keys.map(key => {
      const data = localStorage.getItem(key);
      const size = data ? (data.length / 1024).toFixed(2) + ' KB' : '0 KB';
      return { key, size };
    });
    setDbStats(stats);
  };

  useEffect(() => {
    updateStats();
  }, []);

  const handleClearDatabase = () => {
    if (confirm('ATENÇÃO: Isso apagará TODOS os dados do ERP salvos neste navegador. Esta ação é irreversível. Deseja continuar?')) {
      keys.forEach(k => localStorage.removeItem(k));
      alert('Sistema resetado! Recarregando...');
      window.location.reload();
    }
  };

  const downloadBackup = () => {
    const backup: any = {};
    keys.forEach(k => {
      const data = localStorage.getItem(k);
      if (data) {
        try {
          backup[k] = JSON.parse(data);
        } catch {
          backup[k] = data;
        }
      }
    });
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `amazing_erp_full_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-sky-200 pb-6">
        <div>
          <h1 className="text-4xl font-black text-zinc-900 tracking-tight">Configurações do ERP</h1>
          <p className="text-zinc-500 font-medium mt-1">Gerenciamento de infraestrutura local e segurança de acesso.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={downloadBackup}
            className="px-6 py-3 bg-white border border-sky-200 text-sky-600 rounded-xl hover:bg-sky-50 transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2"
          >
            <Download size={16} /> Exportar Backup
          </button>
          <button 
            onClick={handleClearDatabase}
            className="px-6 py-3 bg-red-50 text-red-600 border border-red-100 rounded-xl hover:bg-red-100 transition-all font-black text-[10px] uppercase tracking-widest flex items-center gap-2"
          >
            <Trash2 size={16} /> Resetar Base
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Database Monitor */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-sky-100 overflow-hidden">
            <div className="p-8 border-b border-zinc-50 flex items-center justify-between bg-zinc-50/50">
              <h2 className="font-black text-zinc-900 text-[10px] uppercase tracking-[0.3em] flex items-center gap-3">
                <HardDrive size={18} className="text-yellow-500" /> 
                Monitor de Armazenamento
              </h2>
              <button onClick={updateStats} className="text-zinc-400 hover:text-zinc-600 transition-colors"><RefreshCw size={16}/></button>
            </div>
            <div className="p-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {dbStats.map((stat) => (
                <div key={stat.key} className="p-5 bg-zinc-50/50 rounded-2xl border border-zinc-100 group hover:border-yellow-200 transition-all">
                  <p className="text-[9px] font-black text-zinc-400 uppercase truncate mb-1" title={stat.key}>
                    {stat.key.replace('amazing_', '')}
                  </p>
                  <p className="text-xl font-black text-zinc-900">{stat.size}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 flex items-start gap-6">
            <div className="p-4 bg-red-100 rounded-2xl text-red-600">
              <AlertCircle size={28} />
            </div>
            <div>
              <p className="text-sm font-black text-red-900 uppercase tracking-widest mb-1">Zona de Segurança</p>
              <p className="text-xs text-red-600 font-medium leading-relaxed">
                Este ERP armazena dados exclusivamente no navegador local (LocalStorage). 
                Recomendamos a exportação de um Backup JSON semanalmente para evitar perda de dados em caso de limpeza do cache do navegador.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-sky-100">
            <h3 className="font-black text-zinc-900 text-[10px] uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
              <UserPlus size={18} className="text-yellow-500" />
              Novo Acesso
            </h3>
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Funcionalidade de convite disponível na versão Cloud."); }}>
              <Input label="Nome do Colaborador" placeholder="Ex: Maria Santos" />
              <Input label="Email Corporativo" type="email" placeholder="maria@amazing.com" />
              <Select label="Privilégios de Acesso" options={roles} />
              <button className="w-full py-4 bg-zinc-900 text-white font-black rounded-2xl shadow-xl shadow-zinc-900/10 hover:bg-zinc-800 transition-all uppercase text-[10px] tracking-widest mt-4">
                Enviar Convite
              </button>
            </form>
          </div>

          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 p-10 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
               <Database size={120} />
            </div>
            <Shield size={40} className="text-yellow-500 mb-6" />
            <h3 className="font-black text-2xl mb-4 tracking-tight">Segurança Amazing</h3>
            <p className="text-zinc-400 text-xs leading-relaxed font-medium">
              Sua infraestrutura de dados local utiliza encriptação nativa do navegador. Para migrar para uma solução multi-utilizador em nuvem, contacte o suporte técnico.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
