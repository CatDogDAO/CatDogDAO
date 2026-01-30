
import React from 'react';

interface MembershipProps {
  onJoinRunner?: () => void;
  onJoinMerchant?: () => void;
  onJoinCustomer?: () => void;
}

const Membership: React.FC<MembershipProps> = ({ onJoinRunner, onJoinMerchant, onJoinCustomer }) => {
  const roles = [
    {
      id: 'runner',
      title: '外送夥伴',
      subtitle: 'Runner Core',
      desc: '專為街頭勇者打造。透過實名驗證與跑單數據連結，您的日常路程將轉化為強大的創作積分。',
      requirement: '實名驗證 + 真實跑單紀錄',
      tag: '創作積分 x1.5',
      status: '活躍狀態：偵測中',
      coreAttr: '實名認證',
      color: 'primary', // Orange
      icon: 'delivery_dining',
      borderColor: 'border-primary/50',
      glow: 'shadow-[0_20px_50px_rgba(242,127,13,0.3)]',
    },
    {
      id: 'merchant',
      title: '餐廳業者',
      subtitle: 'Source Hub',
      desc: '賦能在地餐飲品牌。透過數據共享與出餐效率監控，共同構建去中心化的美食供應鏈。',
      requirement: '店面驗證 + 營業執照',
      tag: '出餐效率：98%',
      status: '數據共享：已同步',
      coreAttr: '供應鏈節點',
      color: 'secondary', // Cyan
      icon: 'restaurant',
      borderColor: 'border-secondary/50',
      glow: 'shadow-[0_20px_50px_rgba(45,212,191,0.3)]',
    },
    {
      id: 'customer',
      title: '一般顧客',
      subtitle: 'Eco Node',
      desc: '支持生態系的社群基石。參與消費獎勵計畫，享受極簡的 Web3 支付與在地優惠。',
      requirement: '一般民眾免審核加入',
      tag: '消費獎勵 x1.2',
      status: '節點狀態：連線中',
      coreAttr: '社群節點',
      color: 'white',
      icon: 'person',
      borderColor: 'border-white/20',
      glow: 'shadow-[0_20px_50px_rgba(255,255,255,0.1)]',
    }
  ];

  return (
    <section className="w-full py-32 px-6 lg:px-40 bg-black relative overflow-hidden" id="membership">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-24">
          <div className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white/40 text-[10px] font-black uppercase tracking-[0.4em] mb-8">
            Identity Protocol 2.0
          </div>
          <h2 className="text-5xl lg:text-7xl font-black tracking-tighter mb-8 italic">
            加入 <span className="text-primary">CatDogDAO</span> 協議
          </h2>
          <p className="text-slate-500 text-xl max-w-3xl leading-relaxed">
            透過區塊鏈技術，我們將外送、餐飲與消費行為轉化為具備價值的數位資產。
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {roles.map((role) => (
            <div 
              key={role.id} 
              className={`group relative flex flex-col p-12 rounded-[48px] bg-[#111111] border-2 ${role.borderColor} ${role.glow} transition-all duration-700 hover:-translate-y-6 hover:rotate-[1.5deg] preserve-3d`}
            >
              {/* Verification Scan Line (Only for Runner and Merchant) */}
              {(role.id === 'runner' || role.id === 'merchant') && (
                <div className={`animate-scan-line text-${role.color} opacity-40 top-0 left-0 w-full z-20`}></div>
              )}

              {/* Status Header */}
              <div className="flex justify-between items-center mb-12">
                <div className={`px-3 py-1 bg-black/40 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2`}>
                   <div className={`w-1.5 h-1.5 rounded-full bg-${role.color} ${role.id !== 'customer' ? 'animate-pulse' : ''}`}></div>
                   <span className="text-[9px] font-black text-white/60 uppercase tracking-widest">{role.status}</span>
                </div>
                <span className={`text-[10px] font-black text-${role.color} uppercase tracking-tighter`}>{role.coreAttr}</span>
              </div>

              {/* Icon & 3D Lighting Effect */}
              <div className="relative mb-12">
                <div className={`w-28 h-28 rounded-[32px] bg-${role.color}/5 flex items-center justify-center text-${role.color} border border-${role.color}/20 z-10 relative overflow-hidden group-hover:scale-110 transition-transform duration-500`}>
                  <span className="material-symbols-outlined text-6xl font-bold">{role.icon}</span>
                  <div className={`absolute inset-0 bg-gradient-to-t from-${role.color}/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                </div>
                {/* Dynamic Verification Ring */}
                {(role.id === 'runner' || role.id === 'merchant') && (
                  <div className={`absolute -inset-8 rounded-full border-2 border-${role.color}/10 animate-pulse-ring`}></div>
                )}
              </div>

              <div className="flex flex-col gap-6 mb-12 flex-grow">
                <div>
                  <span className={`text-[11px] font-black uppercase tracking-[0.4em] text-${role.color} opacity-60 mb-2 block`}>{role.subtitle}</span>
                  <h3 className="text-4xl font-black tracking-tight">{role.title}</h3>
                </div>
                <div className="flex">
                   <span className={`text-[10px] font-black px-4 py-1.5 rounded-xl border-2 border-${role.color}/30 text-${role.color} bg-${role.color}/5 backdrop-blur-sm`}>
                     {role.tag}
                   </span>
                </div>
                <p className="text-slate-400 leading-relaxed font-medium text-lg">
                  {role.desc}
                </p>
              </div>

              <div className="pt-10 border-t border-white/5 space-y-8 text-left">
                <div className="flex items-start gap-4">
                  <div className={`mt-1 p-1 rounded-full bg-${role.color}/20 text-${role.color}`}>
                    <span className="material-symbols-outlined text-xs font-black">verified</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1">驗證協議：{role.id === 'customer' ? 'Eco-Auth' : 'zk-Verification'}</span>
                    <span className="text-sm font-bold text-slate-300 italic">{role.requirement}</span>
                  </div>
                </div>
                <button 
                  onClick={() => {
                    if (role.id === 'runner') onJoinRunner?.();
                    if (role.id === 'merchant') onJoinMerchant?.();
                    if (role.id === 'customer') onJoinCustomer?.();
                  }}
                  className={`w-full py-5 rounded-3xl text-black font-black hover:brightness-110 transition-all flex items-center justify-center gap-4 shadow-2xl group/btn active:scale-95`}
                  style={{ backgroundColor: role.id === 'customer' ? '#ffffff' : (role.id === 'runner' ? '#f27f0d' : '#2dd4bf') }}
                >
                  <span className="text-lg">申請加入</span>
                  <span className="material-symbols-outlined font-black group-hover/btn:translate-x-2 transition-transform">arrow_forward</span>
                </button>
              </div>

              {/* 3D Holographic Corner Gradient */}
              <div className={`absolute -bottom-10 -right-10 w-48 h-48 bg-${role.color}/10 blur-[80px] rounded-full group-hover:bg-${role.color}/20 transition-all pointer-events-none`}></div>
            </div>
          ))}
        </div>
        
        {/* Footer Banner */}
        <div className="mt-24 p-12 rounded-[56px] bg-[#151515] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 opacity-30"></div>
          <div className="flex items-center gap-8 relative z-10">
            <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
               <span className="material-symbols-outlined text-4xl font-black animate-float">privacy_tip</span>
            </div>
            <div>
              <h4 className="text-2xl font-black mb-2 italic">私密性保障技術 (Zero Knowledge)</h4>
              <p className="text-slate-500 text-lg max-w-xl">
                您的現實身份與跑單數據皆受到 zk-Auth 協議保護，僅產出代表身份的數位憑證。
              </p>
            </div>
          </div>
          <button className="px-12 py-5 bg-primary text-background-dark font-black rounded-3xl hover:scale-105 transition-all text-lg shadow-xl relative z-10 text-left">
            查看隱私驗證指南
          </button>
        </div>
      </div>
    </section>
  );
};

export default Membership;
