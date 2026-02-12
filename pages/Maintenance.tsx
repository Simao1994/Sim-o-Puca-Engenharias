
import React, { useState, useEffect, useMemo } from 'react';
import { Wrench, Plus, Search, X, Trash2, Edit, Save } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { formatAOA } from '../constants';
import { Manutencao } from '../types';

const MaintenancePage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<Manutencao | null>(null);
  
  const [records, setRecords] = useState<Manutencao[]>(() => {
    const saved = localStorage.getItem('amazing_manutencao');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('amazing_manutencao', JSON.stringify(records));
  }, [records]);

  const [formData, setFormData] = useState({
    descricao: '',
    quantidade: 1,
    preco_unitario: 0,
    data_manutencao: new Date().toISOString().split('T')[0],
    responsavel: 'Carlos Silva (Oficina)',
    supervisor: 'João Admin'
  });

  const precoTotal = formData.quantidade * formData.preco_unitario;

  const filteredRecords = useMemo(() => {
    return records.filter(r => 
      r.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.responsavel_id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, records]);

  const handleOpenModal = (item?: Manutencao) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        descricao: item.descricao,
        quantidade: item.quantidade,
        preco_unitario: item.preco_unitario,
        data_manutencao: item.data_manutencao,
        responsavel: item.responsavel_id,
        supervisor: item.supervisor_id
      });
    } else {
      setEditingItem(null);
      setFormData({
        descricao: '',
        quantidade: 1,
        preco_unitario: 0,
        data_manutencao: new Date().toISOString().split('T')[0],
        responsavel: 'Carlos Silva (Oficina)',
        supervisor: 'João Admin'
      });
    }
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isEditing = !!editingItem;
    
    if (!confirm(isEditing ? "Deseja salvar as alterações neste registro de oficina?" : "Confirmar a inclusão deste novo registro de manutenção?")) return;

    const data: Manutencao = {
      id: isEditing ? editingItem.id : Math.random().toString(36).substr(2, 9),
      descricao: formData.descricao,
      quantidade: formData.quantidade,
      preco_unitario: formData.preco_unitario,
      preco_total: precoTotal,
      data_manutencao: formData.data_manutencao,
      responsavel_id: formData.responsavel,
      supervisor_id: formData.supervisor
    };

    if (isEditing) {
      setRecords(records.map(r => r.id === editingItem.id ? data : r));
    } else {
      setRecords([data, ...records]);
    }

    setShowModal(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Deseja excluir este registro de manutenção permanentemente?')) {
      setRecords(records.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 uppercase">Manutenção & Oficina</h1>
          <p className="text-zinc-500 font-medium">Histórico de intervenções e custos de frota.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 font-bold shadow-lg shadow-yellow-500/20">
          <Plus size={18} /> Incluir Manutenção
        </Button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-200">
        <Input 
          placeholder="Pesquisar descrição ou mecânico..." 
          icon={<Search size={18} className="text-zinc-400" />} 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-zinc-50 border-none"
        />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-zinc-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              <th className="px-6 py-5">Descrição</th>
              <th className="px-6 py-5">Data</th>
              <th className="px-6 py-5">Oficina/Responsável</th>
              <th className="px-6 py-5 text-right">Total</th>
              <th className="px-6 py-5 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filteredRecords.length > 0 ? filteredRecords.map((rec) => (
              <tr key={rec.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-bold text-zinc-900 block leading-tight">{rec.descricao}</span>
                  <span className="text-[9px] text-zinc-400 font-bold uppercase">ID: {rec.id}</span>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-600 font-medium">{new Date(rec.data_manutencao).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm text-zinc-600 font-medium">{rec.responsavel_id}</td>
                <td className="px-6 py-4 text-sm font-black text-zinc-900 text-right">{formatAOA(rec.preco_total)}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => handleOpenModal(rec)} className="p-2 text-zinc-400 hover:text-yellow-600 transition-colors"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(rec.id)} className="p-2 text-zinc-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-zinc-400 font-medium">Nenhum registro de oficina.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/60 backdrop-blur-md p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 bg-zinc-900 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editingItem ? <Edit size={20} className="text-yellow-500" /> : <Wrench size={20} className="text-yellow-500" />} 
                {editingItem ? 'Alterar Registro de Manutenção' : 'Incluir Nova Manutenção'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-zinc-800 rounded-full transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <Input 
                label="Descrição do Serviço" 
                required
                value={formData.descricao}
                onChange={(e) => setFormData({...formData, descricao: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-6">
                <Input label="Quantidade" type="number" required value={formData.quantidade} onChange={(e) => setFormData({...formData, quantidade: Number(e.target.value)})} />
                <Input label="Preço Unitário (AOA)" type="number" required value={formData.preco_unitario} onChange={(e) => setFormData({...formData, preco_unitario: Number(e.target.value)})} />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Input label="Data" type="date" required value={formData.data_manutencao} onChange={(e) => setFormData({...formData, data_manutencao: e.target.value})} />
                <Input label="Responsável" required value={formData.responsavel} onChange={(e) => setFormData({...formData, responsavel: e.target.value})} />
              </div>
              <div className="bg-zinc-900 p-6 rounded-2xl flex justify-between items-center border-l-4 border-yellow-500">
                <span className="text-zinc-400 text-xs font-black uppercase tracking-widest">Custo Calculado</span>
                <span className="text-2xl font-black text-white">{formatAOA(precoTotal)}</span>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setShowModal(false)} type="button">Cancelar</Button>
                <Button type="submit" className="font-bold flex items-center gap-2">
                   {editingItem ? <Save size={18}/> : <Plus size={18}/>}
                   {editingItem ? 'Salvar Alterações' : 'Confirmar Inclusão'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaintenancePage;
