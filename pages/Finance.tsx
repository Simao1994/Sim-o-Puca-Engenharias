
import React, { useState, useEffect, useMemo } from 'react';
import { Wallet, FileText, Plus, Search, TrendingUp, PieChart, Download, X, Trash2, Edit, Save } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { formatAOA } from '../constants';
import { NotaFiscal } from '../types';

const FinancePage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<NotaFiscal | null>(null);
  const [valorInput, setValorInput] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [notas, setNotas] = useState<NotaFiscal[]>(() => {
    const saved = localStorage.getItem('amazing_notas');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('amazing_notas', JSON.stringify(notas));
  }, [notas]);

  const totalReceita = useMemo(() => notas.reduce((acc, n) => acc + n.valor_total, 0), [notas]);
  const totalIVA = totalReceita * 0.14;

  const filteredNotas = useMemo(() => {
    return notas.filter(n => 
      n.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
      n.fornecedor.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, notas]);

  const handleOpenModal = (item?: NotaFiscal) => {
    setEditingItem(item || null);
    setValorInput(item ? item.valor_total : 0);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const valor = Number(formData.get('valor'));
    const isEditing = !!editingItem;

    if (!confirm(isEditing ? "Deseja salvar as alterações nesta nota fiscal?" : "Confirmar a inclusão desta nova nota fiscal?")) return;
    
    const data: NotaFiscal = {
      id: isEditing ? editingItem.id : Math.random().toString(36).substr(2, 9),
      numero: formData.get('numero') as string,
      fornecedor: formData.get('fornecedor') as string,
      data_emissao: formData.get('data') as string,
      valor_total: valor,
      impostos: valor * 0.14,
      detalhes: { status: 'Liquidada' }
    };

    if (isEditing) {
      setNotas(notas.map(n => n.id === editingItem.id ? data : n));
    } else {
      setNotas([...notas, data]);
    }

    setShowModal(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Excluir esta nota fiscal permanentemente?')) {
      setNotas(notas.filter(n => n.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 uppercase">Contabilidade & Faturamento</h1>
          <p className="text-zinc-500 font-medium">Gestão financeira da Amazing Corporation.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => window.print()} className="flex items-center gap-2">
            <Download size={18} /> Exportar
          </Button>
          <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 shadow-lg shadow-yellow-500/20">
            <Plus size={18} /> Incluir Nota Fiscal
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-500 text-xs font-black uppercase tracking-widest">Receita</span>
            <TrendingUp className="text-green-500" size={20} />
          </div>
          <p className="text-3xl font-black text-zinc-900">{formatAOA(totalReceita)}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-zinc-500 text-xs font-black uppercase tracking-widest">IVA (14%)</span>
            <PieChart className="text-blue-500" size={20} />
          </div>
          <p className="text-3xl font-black text-zinc-900">{formatAOA(totalIVA)}</p>
        </div>
        <div className="bg-zinc-900 p-6 rounded-2xl text-white shadow-xl">
          <span className="text-yellow-500 text-xs font-black uppercase tracking-widest block mb-2">Total Lançado</span>
          <p className="text-4xl font-black">{notas.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <h3 className="font-bold text-zinc-900 uppercase text-xs tracking-widest">Registros Fiscais</h3>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Pesquisar..." 
              className="w-full pl-9 pr-4 py-2 bg-zinc-50 border-none rounded-xl text-sm outline-none" 
            />
          </div>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              <th className="px-6 py-4">Nº Nota</th>
              <th className="px-6 py-4">Entidade</th>
              <th className="px-6 py-4 text-center">Data</th>
              <th className="px-6 py-4 text-right">Valor Bruto</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filteredNotas.length > 0 ? filteredNotas.map((n) => (
              <tr key={n.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-zinc-900">{n.numero}</td>
                <td className="px-6 py-4 text-sm text-zinc-600 font-medium">{n.fornecedor}</td>
                <td className="px-6 py-4 text-sm text-zinc-600 text-center">{n.data_emissao}</td>
                <td className="px-6 py-4 text-sm font-black text-zinc-900 text-right">{formatAOA(n.valor_total)}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => handleOpenModal(n)} className="p-2 text-zinc-400 hover:text-yellow-600"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(n.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={16} /></button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={5} className="px-6 py-12 text-center text-zinc-400">Nenhum registro encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/60 backdrop-blur-md p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 bg-zinc-900 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editingItem ? <Edit size={20} className="text-yellow-500" /> : <FileText size={20} className="text-yellow-500" />} 
                {editingItem ? 'Alterar Nota Fiscal' : 'Incluir Nota Fiscal'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-zinc-800 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <Input name="numero" label="Número da Nota" defaultValue={editingItem?.numero} required />
              <Input name="fornecedor" label="Fornecedor / Cliente" defaultValue={editingItem?.fornecedor} required />
              <div className="grid grid-cols-2 gap-4">
                <Input name="data" label="Data de Emissão" type="date" defaultValue={editingItem?.data_emissao} required />
                <Input 
                  name="valor" 
                  label="Valor Bruto (AOA)" 
                  type="number" 
                  value={valorInput}
                  onChange={(e) => setValorInput(Number(e.target.value))}
                  required 
                />
              </div>
              <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-200">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black uppercase text-yellow-800">Cálculo de IVA Automático (14%):</span>
                  <span className="text-lg font-black text-zinc-900">{formatAOA(valorInput * 0.14)}</span>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancelar</Button>
                <Button type="submit" className="font-bold flex items-center gap-2">
                  {editingItem ? <Save size={18}/> : <Plus size={18}/>}
                  {editingItem ? 'Salvar Alterações' : 'Confirmar Lançamento'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FinancePage;
