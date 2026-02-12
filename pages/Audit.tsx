
import React from 'react';
import { ShieldCheck, Search, Filter, CheckCircle, AlertTriangle } from 'lucide-react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const AuditPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Auditoria de Meios</h1>
          <p className="text-zinc-500">Controle de qualidade e inspeção de frotas.</p>
        </div>
        <Button className="flex items-center gap-2">
          <ShieldCheck size={18} />
          Nova Inspeção
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border-l-4 border-yellow-500 shadow-sm">
          <p className="text-zinc-500 text-sm">Auditorias este mês</p>
          <p className="text-3xl font-bold text-zinc-900 mt-1">24</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-green-500 shadow-sm">
          <p className="text-zinc-500 text-sm">Aprovados</p>
          <p className="text-3xl font-bold text-zinc-900 mt-1">18</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-red-500 shadow-sm">
          <p className="text-zinc-500 text-sm">Reprovados</p>
          <p className="text-3xl font-bold text-zinc-900 mt-1">6</p>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-blue-500 shadow-sm">
          <p className="text-zinc-500 text-sm">Taxa de Conformidade</p>
          <p className="text-3xl font-bold text-zinc-900 mt-1">75%</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-3 w-1/2">
             <Input placeholder="Filtrar por chapa ou motorista..." icon={<Search size={16} />} />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter size={16} /> Filtros Avançados
          </Button>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-zinc-50 border-b border-zinc-200 text-xs font-semibold text-zinc-500 uppercase">
              <th className="px-6 py-4">Data Inspeção</th>
              <th className="px-6 py-4">Veículo/Meio</th>
              <th className="px-6 py-4">Auditor</th>
              <th className="px-6 py-4 text-center">Resultado</th>
              <th className="px-6 py-4">Observações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200">
            <tr>
              <td className="px-6 py-4 text-sm text-zinc-600">22/03/2024</td>
              <td className="px-6 py-4 text-sm font-bold text-zinc-900">Mota LD-45-23-AA</td>
              <td className="px-6 py-4 text-sm text-zinc-600">Eng. Manuel</td>
              <td className="px-6 py-4 text-center">
                <span className="inline-flex items-center gap-1 text-green-600 font-bold bg-green-50 px-2 py-1 rounded text-xs">
                  <CheckCircle size={14} /> Aprovado
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-zinc-500 italic">Condição impecável.</td>
            </tr>
            <tr>
              <td className="px-6 py-4 text-sm text-zinc-600">21/03/2024</td>
              <td className="px-6 py-4 text-sm font-bold text-zinc-900">Mota LD-12-09-BC</td>
              <td className="px-6 py-4 text-sm text-zinc-600">Eng. Manuel</td>
              <td className="px-6 py-4 text-center">
                <span className="inline-flex items-center gap-1 text-red-600 font-bold bg-red-50 px-2 py-1 rounded text-xs">
                  <AlertTriangle size={14} /> Reprovado
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-zinc-500 italic">Pneus gastos acima do limite legal.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditPage;
