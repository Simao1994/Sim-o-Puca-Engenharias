
import React, { useState, useEffect, useMemo } from 'react';
import { Package, Search, Plus, X, Trash2, Box, Edit, Save } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { formatAOA } from '../constants';
import { InventarioItem } from '../types';

const InventoryPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<InventarioItem | null>(null);
  
  const [items, setItems] = useState<InventarioItem[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_inventario');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('amazing_inventario', JSON.stringify(items));
  }, [items]);

  const totalInventario = useMemo(() => items.reduce((acc, curr) => acc + curr.total, 0), [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => item.nome.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm, items]);

  const handleOpenModal = (item?: InventarioItem) => {
    setEditingItem(item || null);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const qtd = Number(formData.get('qtd'));
    const preco = Number(formData.get('preco'));
    const nome = formData.get('nome') as string;
    const isEditing = !!editingItem;

    if (!nome) return;
    
    if (!confirm(isEditing ? "Deseja salvar as alterações neste item?" : "Confirmar a inclusão deste novo item no stock?")) return;
    
    const data: InventarioItem = {
      id: isEditing ? editingItem!.id : Math.random().toString(36).substr(2, 9),
      nome,
      qtd,
      preco,
      total: qtd * preco
    };

    if (isEditing) {
      setItems(items.map(i => i.id === editingItem!.id ? data : i));
    } else {
      setItems([...items, data]);
    }

    setShowModal(false);
    setEditingItem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Deseja remover este item do inventário permanentemente?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-zinc-900 uppercase">Gestão de Stock</h1>
          <p className="text-zinc-500 font-medium">Controle de peças e materiais da Amazing Corp.</p>
        </div>
        <Button onClick={() => handleOpenModal()} className="flex items-center gap-2 font-bold shadow-lg shadow-yellow-500/20">
          <Plus size={18} /> Incluir no Stock
        </Button>
      </div>

      <div className="bg-zinc-900 p-8 rounded-3xl text-white flex items-center justify-between shadow-xl relative overflow-hidden">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center text-zinc-900 shadow-lg">
            <Package size={32} />
          </div>
          <div>
            <p className="text-zinc-400 text-xs font-black uppercase tracking-widest mb-1">Valor Patrimonial em Stock</p>
            <p className="text-4xl font-black text-yellow-500">{formatAOA(totalInventario)}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-zinc-200 shadow-sm">
        <Input 
          placeholder="Pesquisar por nome do material..." 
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
              <th className="px-6 py-5">Item de Stock</th>
              <th className="px-6 py-5 text-center">Quantidade</th>
              <th className="px-6 py-5 text-right">Valor Total</th>
              <th className="px-6 py-5 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filteredItems.length > 0 ? filteredItems.map(item => (
              <tr key={item.id} className="hover:bg-zinc-50/50 transition-colors">
                <td className="px-6 py-4">
                  <span className="text-sm font-black text-zinc-900">{item.nome}</span>
                  <span className="block text-[10px] text-zinc-400 font-bold">SKU: {item.id}</span>
                </td>
                <td className="px-6 py-4 text-sm text-zinc-900 text-center font-black">{item.qtd}</td>
                <td className="px-6 py-4 text-sm font-black text-zinc-900 text-right">{formatAOA(item.total)}</td>
                <td className="px-6 py-4 text-right flex justify-end gap-2">
                  <button onClick={() => handleOpenModal(item)} className="p-2 text-zinc-400 hover:text-yellow-600"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 text-zinc-400 hover:text-red-500"><Trash2 size={16} /></button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan={4} className="px-6 py-12 text-center text-zinc-400">Inventário vazio.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/60 backdrop-blur-md p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-6 bg-zinc-900 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                {editingItem ? <Edit size={20} className="text-yellow-500" /> : <Box size={20} className="text-yellow-500" />} 
                {editingItem ? 'Alterar Item' : 'Incluir no Stock'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-zinc-800 rounded-full"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <Input name="nome" label="Nome do Material" defaultValue={editingItem?.nome} required />
              <div className="grid grid-cols-2 gap-4">
                <Input name="qtd" label="Quantidade" type="number" defaultValue={editingItem?.qtd} required />
                <Input name="preco" label="Preço Unit. (AOA)" type="number" defaultValue={editingItem?.preco} required />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" type="button" onClick={() => setShowModal(false)}>Cancelar</Button>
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

export default InventoryPage;