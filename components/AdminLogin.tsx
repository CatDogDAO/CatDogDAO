
import React, { useState } from 'react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be a backend call. For this demo, let's use a static key.
    if (password === 'catdog2025') {
      onLoginSuccess();
    } else {
      setError(true);
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <section className="w-full min-h-screen flex items-center justify-center bg-black px-6">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#f27f0d 1px, transparent 0)', backgroundSize: '30px 30px' }}></div>
      
      <div className={`w-full max-w-md p-12 rounded-[40px] bg-[#111] border-2 ${error ? 'border-red-500 animate-pulse' : 'border-primary/30'} shadow-[0_0_60px_rgba(242,127,13,0.15)] relative z-10`}>
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-20 h-20 bg-primary/20 rounded-[28px] flex items-center justify-center text-primary mb-6 shadow-[0_0_30px_rgba(242,127,13,0.2)]">
            <span className="material-symbols-outlined text-4xl font-black">shield_person</span>
          </div>
          <h2 className="text-3xl font-black italic tracking-tighter mb-2">管理員身分驗證</h2>
          <p className="text-white/40 text-sm font-medium">請輸入內部授權金鑰以進入生態系後台</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 material-symbols-outlined text-white/20">lock</span>
            <input 
              type="password"
              placeholder="授權金鑰 (提示: catdog2025)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-white font-bold placeholder:text-white/10 outline-none focus:border-primary transition-all"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full py-5 bg-primary text-black font-black rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            <span>啟動存取協議</span>
            <span className="material-symbols-outlined font-black">verified_user</span>
          </button>
        </form>

        <div className="mt-10 pt-10 border-t border-white/5 text-center">
           <p className="text-[10px] text-white/20 font-black uppercase tracking-[0.3em]">Warning: Authorized Personnel Only</p>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
