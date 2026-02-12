
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, Search, Edit, Trash2, UserPlus, Camera, Printer, X, Save
} from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { formatAOA } from '../constants';
import { Funcionario, Departamento } from '../types';

const HRPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<Funcionario | null>(null);
  
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_funcionarios');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [departamentos] = useState<Departamento[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_departamentos');
      return saved ? JSON.parse(saved) : [
        { id: '1', nome: 'Logística', descricao: 'Operações' },
        { id: '2', nome: 'Financeiro', descricao: 'Finanças' }
      ];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('amazing_funcionarios', JSON.stringify(funcionarios));
  }, [funcionarios]);

  const filteredEmployees = useMemo(() => {
    return funcionarios.filter(emp => 
      emp.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.funcao.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, funcionarios]);

  const handleOpenModal = (item?: Funcionario) => {
    setEditingItem(item || null);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const isEditing = !!editingItem;

    const data: Funcionario = {
      id: isEditing ? editingItem!.id : Math.random().toString(36).substr(2, 9),
      nome: formData.get('nome') as string,
      funcao: formData.get('funcao') as string,
      departamento_id: formData.get('departamento') as string,
      data_ingresso: formData.get('data_ingresso') as string,
      nivel_escolaridade: formData.get('escolaridade') as string,
      area_formacao: formData.get('formacao') as string,
      salario: Number(formData.get('salario')),
      subsidio_ferias: Number(formData.get('salario')),
      subsidio_alimentacao: Number(formData.get('alimentacao')),
      subsidio_transporte: Number(formData.get('transporte')),
      bonus_anuais: Number(formData.get('bonus')),
      outros_bonus: Number(formData.get('outros')),
      foto_url: isEditing ? editingItem!.foto_url : `https://i.pravatar.cc/150?u=${Math.random()}`
    };

    if (isEditing) {
      setFuncionarios(funcionarios.map(f => f.id === editingItem!.id ? data : f));
    } else {
      setFuncionarios([...funcionarios, data]);
    }

    setShowModal(false);
    setEditingItem(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-sky-200 print:hidden">
        <div>
          <h1 className="text-4xl font-black text-zinc-900 tracking-tight uppercase">Capital Humano</h1>
          <p className="text-zinc-500 font-medium mt-1">Gestão de {funcionarios.length} talentos da corporação.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => window.print()} className="font-bold py-4 px-6 rounded-2xl border-sky-200">
            <Printer size={18} className="mr-2"/> Imprimir Folha
          </Button>
          <button 
            onClick={() => handleOpenModal()} 
            className="px-8 py-4 bg-yellow-500 text-zinc-900 font-black rounded-2xl shadow-xl shadow-yellow-500/20 hover:bg-yellow-600 transition-all active:scale-95 flex items-center gap-2 uppercase text-[10px] tracking-widest"
          >
            <UserPlus size={18} /> Admitir Funcionário
          </button>
        </div>
      </div>

      <div className="bg-white p-2 rounded-[2rem] shadow-sm border border-sky-100 print:hidden">
        <Input 
          placeholder="Pesquisar por nome do colaborador ou cargo..." 
          icon={<Search size={20} className="text-zinc-400" />} 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none py-4 text-lg font-semibold"
        />
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-sky-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50/50 border-b border-zinc-100 text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">
              <th className="px-8 py-6">Perfil</th>
              <th className="px-8 py-6">Cargo & Departamento</th>
              <th className="px-8 py-6 text-right">Remuneração Base</th>
              <th className="px-8 py-6 text-right print:hidden">Gestão</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-50">
            {filteredEmployees.map((emp) => (
              <tr key={emp.id} className="hover:bg-zinc-50/30 transition-all group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-100 overflow-hidden border-2 border-white shadow-md group-hover:scale-110 transition-transform">
                      <img src={emp.foto_url} alt={emp.nome} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-bold text-zinc-900 text-base">{emp.nome}</span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className="text-sm font-medium text-zinc-600 block">{emp.funcao}</span>
                  <span className="text-[10px] text-sky-600 font-black uppercase tracking-widest">{emp.departamento_id}</span>
                </td>
                <td className="px-8 py-5 text-sm font-black text-zinc-900 text-right">
                  {formatAOA(emp.salario)}
                </td>
                <td className="px-8 py-5 text-right flex justify-end gap-2 print:hidden">
                  <button onClick={() => handleOpenModal(emp)} className="p-3 text-zinc-300 hover:text-yellow-600 hover:bg-yellow-50 rounded-xl transition-all"><Edit size={16} /></button>
                  <button onClick={() => { if(confirm("Demitir funcionário?")) setFuncionarios(funcionarios.filter(f => f.id !== emp.id)); }} className="p-3 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
              <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-3">
                {editingItem ? <Edit className="text-yellow-500" /> : <UserPlus className="text-yellow-500" />} 
                {editingItem ? 'Alterar Ficha' : 'Admissão de Funcionário'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-3 hover:bg-zinc-200 rounded-full transition-all"><X size={24} className="text-zinc-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="md:col-span-1">
                  <div className="aspect-square rounded-[2rem] bg-zinc-50 border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-400 relative overflow-hidden group">
                    {editingItem?.foto_url ? <img src={editingItem.foto_url} className="w-full h-full object-cover" /> : <Camera size={48} />}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                       <span className="text-white text-[10px] font-black uppercase">Fotografia Digital</span>
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 space-y-5">
                  <Input name="nome" label="Nome Completo" defaultValue={editingItem?.nome} required />
                  <div className="grid grid-cols-2 gap-5">
                    <Input name="funcao" label="Cargo / Função" defaultValue={editingItem?.funcao} required />
                    <Select name="departamento" label="Departamento Alocado" defaultValue={editingItem?.departamento_id} options={departamentos.map(d => ({ value: d.nome, label: d.nome }))} />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <Input name="data_ingresso" label="Data de Início" type="date" defaultValue={editingItem?.data_ingresso} required />
                    <Input name="formacao" label="Formação Académica" defaultValue={editingItem?.area_formacao} />
                  </div>
                </div>
              </div>

              <div className="bg-zinc-900 p-8 rounded-[2rem] text-white grid grid-cols-2 md:grid-cols-3 gap-6 border-l-8 border-yellow-500 shadow-2xl shadow-zinc-900/10">
                <Input name="salario" label="Vencimento Base (AOA)" type="number" defaultValue={editingItem?.salario} className="bg-zinc-800 border-zinc-700 text-white" required />
                <Input name="alimentacao" label="Sub. Alimentação" type="number" defaultValue={editingItem?.subsidio_alimentacao} className="bg-zinc-800 border-zinc-700 text-white" />
                <Input name="transporte" label="Sub. Transporte" type="number" defaultValue={editingItem?.subsidio_transporte} className="bg-zinc-800 border-zinc-700 text-white" />
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t border-zinc-100">
                <button type="button" onClick={() => setShowModal(false)} className="px-6 text-[10px] font-black uppercase tracking-widest text-zinc-400">Voltar</button>
                <button type="submit" className="px-10 py-4 bg-yellow-500 text-zinc-900 font-black rounded-2xl shadow-xl shadow-yellow-500/20 hover:bg-yellow-600 transition-all uppercase text-[10px] tracking-widest">
                  {editingItem ? 'Actualizar Ficha' : 'Confirmar Admissão'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default HRPage;
