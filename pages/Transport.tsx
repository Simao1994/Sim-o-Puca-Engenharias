
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Truck, Search, Plus, Bike, Camera, Printer, Edit, Trash2, X, Save, Settings2, MapPin, Users, ChevronRight
} from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import EmptyState from '../components/ui/EmptyState';
import { formatAOA } from '../constants';
import { Motoqueiro, Municipio, GrupoFrota } from '../types';

const TransportPage: React.FC = () => {
  const [showModal, setShowModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState<Motoqueiro | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estados com persistência
  const [motoqueiros, setMotoqueiros] = useState<Motoqueiro[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_motoqueiros');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [municipios, setMunicipios] = useState<Municipio[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_municipios');
      return saved ? JSON.parse(saved) : [
        { id: '1', nome: 'Viana' },
        { id: '2', nome: 'Belas' },
        { id: '3', nome: 'Talatona' }
      ];
    } catch { return []; }
  });

  const [grupos, setGrupos] = useState<GrupoFrota[]>(() => {
    try {
      const saved = localStorage.getItem('amazing_grupos_frota');
      return saved ? JSON.parse(saved) : [
        { id: '1', nome: 'Equipa Alfa' },
        { id: '2', nome: 'Equipa Beta' }
      ];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('amazing_motoqueiros', JSON.stringify(motoqueiros));
  }, [motoqueiros]);

  useEffect(() => {
    localStorage.setItem('amazing_municipios', JSON.stringify(municipios));
  }, [municipios]);

  useEffect(() => {
    localStorage.setItem('amazing_grupos_frota', JSON.stringify(grupos));
  }, [grupos]);

  const filteredData = useMemo(() => {
    return motoqueiros.filter(m => 
      m.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.bilhete.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, motoqueiros]);

  const handleOpenModal = (item?: Motoqueiro) => {
    setEditingItem(item || null);
    setPhotoPreview(item?.foto_url || null);
    setShowModal(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1024 * 1024) { // Limite de 1MB para localStorage
        alert("A imagem é muito grande. Escolha uma foto menor que 1MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const isEditing = !!editingItem;

    const nome = formData.get('nome') as string;
    if (!nome) return;

    const data: Motoqueiro = {
      id: isEditing ? editingItem!.id : Math.random().toString(36).substr(2, 9),
      nome,
      bilhete: formData.get('bilhete') as string,
      data_emissao: '',
      telefone: formData.get('telefone') as string,
      telefone_alternativa: '',
      morada: '',
      cidade: '',
      data_entrada: isEditing ? editingItem!.data_entrada : new Date().toISOString().split('T')[0],
      grupo: formData.get('grupo') as string,
      municipio: formData.get('municipio') as string,
      tempo_contrato: formData.get('tempo_contrato') as string,
      tempo_trabalho: isEditing ? editingItem!.tempo_trabalho : '0 meses',
      tempo_resta: formData.get('tempo_contrato') as string,
      prestacao: Number(formData.get('prestacao')),
      foto_url: photoPreview || `https://ui-avatars.com/api/?name=${nome}&background=random`
    };

    if (isEditing) {
      setMotoqueiros(motoqueiros.map(m => m.id === editingItem!.id ? data : m));
    } else {
      setMotoqueiros([...motoqueiros, data]);
    }
    
    setShowModal(false);
    setEditingItem(null);
    setPhotoPreview(null);
  };

  const handleDelete = (id: string, nome: string) => {
    if (confirm(`Remover permanentemente o motoqueiro ${nome}?`)) {
      setMotoqueiros(motoqueiros.filter(m => m.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Estilizado */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-sky-200 print:hidden">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-[10px] font-black uppercase tracking-widest rounded-full">Operação Logística</span>
          </div>
          <h1 className="text-4xl font-black text-zinc-900 tracking-tight">Frota Amazing</h1>
          <p className="text-zinc-500 font-medium mt-1">Gerenciamento centralizado de meios e condutores.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowSettingsModal(true)}
            className="p-4 bg-white border border-sky-200 text-zinc-600 rounded-2xl hover:bg-sky-50 transition-all flex items-center gap-2 font-bold shadow-sm"
          >
            <Settings2 size={20} /> <span className="hidden sm:inline">Listas</span>
          </button>
          <button 
            onClick={() => window.print()}
            className="p-4 bg-white border border-sky-200 text-zinc-600 rounded-2xl hover:bg-sky-50 transition-all flex items-center gap-2 font-bold shadow-sm"
          >
            <Printer size={20} /> <span className="hidden sm:inline">Exportar</span>
          </button>
          <button 
            onClick={() => handleOpenModal()}
            className="px-8 py-4 bg-zinc-900 text-white rounded-2xl hover:bg-zinc-800 transition-all flex items-center gap-3 font-black shadow-xl shadow-zinc-900/10 active:scale-95"
          >
            <Plus size={20} /> INCLUIR CONDUTOR
          </button>
        </div>
      </div>

      {/* Busca Avançada */}
      <div className="relative print:hidden">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-zinc-400">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Filtrar por nome, número de telefone ou Bilhete de Identidade..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-14 pr-6 py-5 bg-white rounded-2xl border-none shadow-sm text-zinc-800 font-semibold focus:ring-4 focus:ring-yellow-500/10 transition-all outline-none placeholder:text-zinc-300"
        />
      </div>

      {/* Grid de Cartões */}
      {motoqueiros.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredData.map((moto) => (
            <div key={moto.id} className="group bg-white rounded-[2rem] p-8 border border-sky-100 shadow-sm hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-500 relative overflow-hidden flex flex-col">
              <div className="flex items-start justify-between mb-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-3xl bg-zinc-100 overflow-hidden border-4 border-white shadow-lg group-hover:scale-110 transition-transform duration-500">
                    <img src={moto.foto_url} alt={moto.nome} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-yellow-500 rounded-xl flex items-center justify-center text-zinc-900 shadow-md">
                    <Bike size={16} />
                  </div>
                </div>
                <div className="flex gap-1 print:hidden">
                  <button onClick={() => handleOpenModal(moto)} className="p-3 text-zinc-300 hover:text-yellow-600 hover:bg-yellow-50 rounded-xl transition-all"><Edit size={16} /></button>
                  <button onClick={() => handleDelete(moto.id, moto.nome)} className="p-3 text-zinc-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={16} /></button>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-black text-zinc-900 leading-tight mb-1">{moto.nome}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-50 px-2 py-1 rounded-md">{moto.grupo}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-sky-600 bg-sky-50 px-2 py-1 rounded-md">{moto.municipio}</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-50">
                  <div>
                    <p className="text-[9px] font-bold text-zinc-400 uppercase">Identidade (BI)</p>
                    <p className="text-xs font-bold text-zinc-700">{moto.bilhete}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-zinc-400 uppercase">Contacto</p>
                    <p className="text-xs font-bold text-zinc-700">{moto.telefone}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-50 flex items-center justify-between">
                <div>
                   <p className="text-[9px] font-bold text-zinc-400 uppercase mb-0.5">Prestação Semanal</p>
                   <p className="text-lg font-black text-zinc-900">{formatAOA(moto.prestacao)}</p>
                </div>
                <button className="flex items-center gap-1 text-[10px] font-black uppercase text-yellow-600 tracking-widest group-hover:gap-2 transition-all">
                  Detalhes <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState 
          title="Nenhum condutor encontrado"
          description="A sua frota está vazia ou os filtros de pesquisa não retornaram resultados."
          actionLabel="Cadastrar Primeiro Motoqueiro"
          onAction={() => handleOpenModal()}
          icon={<Truck size={60} className="text-sky-200" />}
        />
      )}

      {/* Modal de Cadastro/Edição */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 border-b border-zinc-100 flex justify-between items-center bg-zinc-50/50">
              <div>
                <h2 className="text-2xl font-black text-zinc-900 flex items-center gap-3">
                  {editingItem ? <Edit className="text-yellow-500" /> : <Plus className="text-yellow-500" />} 
                  {editingItem ? 'Alterar Registro' : 'Novo Condutor'}
                </h2>
                <p className="text-zinc-500 text-sm font-medium">Preencha os dados oficiais para controle de frota.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-3 hover:bg-zinc-200 rounded-full transition-all"><X size={24} className="text-zinc-400" /></button>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Upload de Foto */}
                <div className="flex flex-col items-center gap-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-48 h-48 rounded-[2rem] bg-zinc-50 border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-zinc-400 overflow-hidden cursor-pointer hover:border-yellow-500 hover:bg-yellow-50 transition-all group relative"
                  >
                    {photoPreview ? (
                      <img src={photoPreview} className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Camera size={48} className="mb-2 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-black uppercase text-center px-4">Carregar Fotografia</span>
                      </>
                    )}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                       <span className="text-white text-[10px] font-black uppercase">Alterar Foto</span>
                    </div>
                  </div>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
                  <p className="text-[10px] text-zinc-400 font-medium text-center italic">Formatos: JPG, PNG. Máx: 1MB.</p>
                </div>

                {/* Dados Principais */}
                <div className="md:col-span-2 space-y-6">
                  <Input name="nome" label="Nome Completo do Condutor" defaultValue={editingItem?.nome} required placeholder="Ex: António Manuel Silva" className="py-3" />
                  <div className="grid grid-cols-2 gap-6">
                    <Input name="bilhete" label="Bilhete de Identidade (BI)" defaultValue={editingItem?.bilhete} required placeholder="000000000LA000" />
                    <Input name="telefone" label="Telemóvel Principal" defaultValue={editingItem?.telefone} required placeholder="900 000 000" />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <Select 
                      name="municipio" 
                      label="Município de Atuação" 
                      defaultValue={editingItem?.municipio} 
                      options={municipios.map(m => ({ value: m.nome, label: m.nome }))} 
                    />
                    <Select 
                      name="grupo" 
                      label="Grupo Operacional" 
                      defaultValue={editingItem?.grupo} 
                      options={grupos.map(g => ({ value: g.nome, label: g.nome }))} 
                    />
                  </div>
                </div>
              </div>

              {/* Informações Financeiras */}
              <div className="bg-zinc-50 p-8 rounded-[2rem] border border-zinc-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input name="tempo_contrato" label="Vigência do Contrato (Meses)" defaultValue={editingItem?.tempo_contrato} required placeholder="Ex: 12 meses" />
                <Input name="prestacao" label="Valor da Prestação Semanal (AOA)" type="number" defaultValue={editingItem?.prestacao} required placeholder="0.00" />
              </div>

              <div className="flex justify-end gap-4 pt-4 border-t border-zinc-100">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="px-8 py-4 text-zinc-400 font-black uppercase text-xs tracking-widest hover:text-zinc-600 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-10 py-4 bg-yellow-500 text-zinc-900 font-black rounded-2xl shadow-xl shadow-yellow-500/20 hover:bg-yellow-600 transition-all active:scale-95 flex items-center gap-2 uppercase text-xs tracking-widest"
                >
                  {editingItem ? <Save size={18}/> : <Plus size={18}/>}
                  {editingItem ? 'Guardar Alterações' : 'Concluir Cadastro'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de Gestão de Listas (Municípios e Grupos) */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-zinc-950/80 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden">
            <div className="p-8 bg-zinc-900 text-white flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <Settings2 size={24} className="text-yellow-500" /> 
                  Configurações da Frota
                </h2>
                <p className="text-zinc-400 text-xs mt-1">Gerencie as opções de seleção do sistema.</p>
              </div>
              <button onClick={() => setShowSettingsModal(false)} className="p-3 hover:bg-zinc-800 rounded-full transition-all"><X size={24} /></button>
            </div>
            
            <div className="p-10 space-y-10">
              {/* Municípios */}
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em] flex items-center gap-2">
                    <MapPin size={16} className="text-sky-500" /> Municípios Ativos
                  </h3>
                  <button 
                    onClick={() => {
                      const n = prompt("Nome do Município:");
                      if (n) setMunicipios([...municipios, { id: Date.now().toString(), nome: n }]);
                    }}
                    className="text-sky-600 hover:text-sky-700 font-black text-[10px] uppercase flex items-center gap-1"
                  >
                    <Plus size={14}/> Adicionar
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {municipios.map(m => (
                    <div key={m.id} className="bg-zinc-50 border border-zinc-100 px-4 py-2 rounded-xl flex items-center gap-3 text-sm font-bold text-zinc-700 group">
                      {m.nome}
                      <button 
                        onClick={() => setMunicipios(municipios.filter(x => x.id !== m.id))}
                        className="text-zinc-300 hover:text-red-500 transition-colors"
                      >
                        <X size={14}/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grupos */}
              <div className="space-y-4 pt-6 border-t border-zinc-100">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-[10px] font-black uppercase text-zinc-400 tracking-[0.2em] flex items-center gap-2">
                    <Users size={16} className="text-yellow-500" /> Grupos Operacionais
                  </h3>
                  <button 
                    onClick={() => {
                      const n = prompt("Nome do Grupo:");
                      if (n) setGrupos([...grupos, { id: Date.now().toString(), nome: n }]);
                    }}
                    className="text-yellow-600 hover:text-yellow-700 font-black text-[10px] uppercase flex items-center gap-1"
                  >
                    <Plus size={14}/> Adicionar
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {grupos.map(g => (
                    <div key={g.id} className="bg-zinc-50 border border-zinc-100 px-4 py-2 rounded-xl flex items-center gap-3 text-sm font-bold text-zinc-700">
                      {g.nome}
                      <button 
                        onClick={() => setGrupos(grupos.filter(x => x.id !== g.id))}
                        className="text-zinc-300 hover:text-red-500 transition-colors"
                      >
                        <X size={14}/>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button 
                  onClick={() => setShowSettingsModal(false)}
                  className="w-full py-4 bg-zinc-100 text-zinc-900 font-black rounded-2xl hover:bg-zinc-200 transition-all uppercase text-[10px] tracking-widest"
                >
                  Concluir e Sincronizar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransportPage;
