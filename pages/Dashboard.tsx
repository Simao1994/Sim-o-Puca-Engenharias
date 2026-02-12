
import React, { useState, useEffect } from 'react';
import { 
  ResponsiveContainer, 
  Tooltip, 
  AreaChart, 
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar
} from 'recharts';
import { Truck, Users, TrendingUp, AlertCircle, MapPin, Activity, LucideIcon } from 'lucide-react';
import { formatAOA } from '../constants';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';

const weeklyData = [
  { name: 'Seg', entregas: 45, receita: 125000 },
  { name: 'Ter', entregas: 52, receita: 145000 },
  { name: 'Qua', entregas: 38, receita: 110000 },
  { name: 'Qui', entregas: 65, receita: 180000 },
  { name: 'Sex', entregas: 48, receita: 135000 },
  { name: 'Sáb', entregas: 70, receita: 195000 },
  { name: 'Dom', entregas: 25, receita: 85000 },
];

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: number;
  color: string;
  isLoading: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, color, isLoading }) => {
  if (isLoading) {
    return <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 h-32"><Skeleton className="h-full w-full" /></div>;
  }
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-xl ${color} text-white shadow-lg`}>
          <Icon size={24} />
        </div>
        {trend !== undefined && (
          <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg ${trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{title}</p>
        <p className="text-3xl font-black text-zinc-900 mt-1">{value}</p>
      </div>
    </div>
  );
};

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">Painel de Controle</h1>
          <p className="text-zinc-500 font-medium">Bem-vindo à Amazing Corporation. Monitoramento em tempo real da frota.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm border border-zinc-100">
          <Activity size={18} className="text-green-500" />
          <span className="text-sm font-bold text-zinc-700 uppercase">Sistema Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          isLoading={isLoading}
          title="Total de Entregas" 
          value="343" 
          icon={Truck} 
          trend={12} 
          color="bg-zinc-900"
        />
        <StatCard 
          isLoading={isLoading}
          title="Receita da Semana" 
          value={formatAOA(975000)} 
          icon={TrendingUp} 
          trend={8.5} 
          color="bg-yellow-500"
        />
        <StatCard 
          isLoading={isLoading}
          title="Corpo de Funcionários" 
          value="48" 
          icon={Users} 
          color="bg-zinc-900"
        />
        <StatCard 
          isLoading={isLoading}
          title="Alertas de Manutenção" 
          value="5" 
          icon={AlertCircle} 
          trend={-2} 
          color="bg-red-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">Eficiência de Entregas</h2>
              <p className="text-xs text-zinc-500 font-medium uppercase mt-1">Volume diário por dia da semana</p>
            </div>
          </div>
          <div className="h-80">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorEntregas" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#eab308" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#eab308" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#71717a', fontWeight: 'bold'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#71717a', fontWeight: 'bold'}} dx={-10} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', padding: '12px' }}
                    itemStyle={{ fontWeight: 'bold', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="entregas" stroke="#eab308" fillOpacity={1} fill="url(#colorEntregas)" strokeWidth={3} dot={{ r: 4, fill: '#eab308', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold text-zinc-900">Saúde Financeira</h2>
              <p className="text-xs text-zinc-500 font-medium uppercase mt-1">Receita bruta em Kwanzas (AOA)</p>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-3 h-3 rounded-full bg-zinc-900"></div>
               <span className="text-[10px] font-bold text-zinc-500 uppercase">Receita Realizada</span>
            </div>
          </div>
          <div className="h-80">
            {isLoading ? <Skeleton className="h-full w-full" /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#71717a', fontWeight: 'bold'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#71717a', fontWeight: 'bold'}} dx={-10} />
                  <Tooltip cursor={{fill: '#f8fafc', radius: 8}} />
                  <Bar dataKey="receita" fill="#18181b" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
      
      <div className="bg-zinc-900 p-8 rounded-3xl text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12">
          <MapPin size={200} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-md">
             <h3 className="text-2xl font-bold text-yellow-500 mb-2">Zonas de Operação em Tempo Real</h3>
             <p className="text-zinc-400 text-sm leading-relaxed">Luanda está com alta demanda de entregas na zona de Viana e Talatona. Recomendado realocação de 3 motoqueiros do Grupo Alfa.</p>
             <div className="mt-6 flex items-center gap-6">
                <div>
                   <p className="text-xs font-bold text-zinc-500 uppercase mb-1">Pico de Demanda</p>
                   <p className="text-lg font-bold">Viana</p>
                </div>
                <div className="w-px h-8 bg-zinc-800"></div>
                <div>
                   <p className="text-xs font-bold text-zinc-500 uppercase mb-1">Velocidade Média</p>
                   <p className="text-lg font-bold">24 km/h</p>
                </div>
             </div>
          </div>
          <div className="flex gap-4">
             <Button variant="primary" className="shadow-yellow-500/20 shadow-xl">Ver Mapa Completo</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;