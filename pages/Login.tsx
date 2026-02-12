
import React, { useState } from 'react';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

interface LoginProps {
  onLogin: (user: any) => void;
}

const LoginPage: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin({ nome: 'Admin Amazing', role: 'admin', email: 'admin@amazing.com' });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#e0f2fe] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-400/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-500/10 blur-[120px] rounded-full"></div>

      <div className="mb-8 flex flex-col items-center relative z-10">
        <div className="w-16 h-16 bg-yellow-500 rounded-2xl flex items-center justify-center text-zinc-900 font-bold text-3xl mb-4 shadow-xl shadow-yellow-500/20">
          A
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Amazing Corporation</h1>
        <p className="text-slate-500 text-sm mt-1 uppercase tracking-[0.3em] font-bold">Enterprise ERP</p>
      </div>

      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 space-y-6 border border-sky-100 relative z-10">
        <div className="text-center">
          <h2 className="text-2xl font-black text-slate-900">{isLogin ? 'Autenticação' : 'Novo Registo'}</h2>
          <p className="text-slate-500 text-sm mt-2">
            {isLogin ? 'Aceda à infraestrutura da Amazing Corp.' : 'Crie o seu perfil de acesso ao sistema.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <Input label="Nome Completo" placeholder="Ex: João Manuel" className="bg-white border-sky-100 text-slate-900" required />
          )}
          <Input label="E-mail" type="email" placeholder="nome@amazing.com" className="bg-white border-sky-100 text-slate-900" required />
          <Input label="Senha" type="password" placeholder="••••••••" className="bg-white border-sky-100 text-slate-900" required />
          
          {isLogin && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded border-sky-200 bg-white text-yellow-500 focus:ring-yellow-500" />
                Lembrar sessão
              </label>
              <button type="button" className="text-yellow-600 font-bold hover:text-yellow-700">Esqueceu?</button>
            </div>
          )}

          <Button 
            type="submit" 
            isLoading={isLoading} 
            className="w-full mt-4 font-black py-4 rounded-2xl"
          >
            {isLogin ? 'ENTRAR NO SISTEMA' : 'CONFIRMAR REGISTO'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-500">
          {isLogin ? 'Ainda não tem acesso?' : 'Já possui conta?'} {' '}
          <button 
            onClick={() => setIsLogin(!isLogin)} 
            className="text-yellow-600 font-black hover:underline"
          >
            {isLogin ? 'Solicitar' : 'Entrar'}
          </button>
        </p>
      </div>

      <p className="mt-8 text-slate-400 text-xs font-bold uppercase tracking-widest">© 2024 Amazing Corporation Logistics</p>
    </div>
  );
};

export default LoginPage;