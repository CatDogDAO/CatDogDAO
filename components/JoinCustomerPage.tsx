
import React, { useState } from 'react';
import { db } from '../services/db';

interface JoinCustomerPageProps {
  onComplete: () => void;
}

const INTEREST_OPTIONS = ['美食外送', '數位藝術', '區塊鏈技術', '在地商圈', '創作者經濟', '社群活動'];

const JoinCustomerPage: React.FC<JoinCustomerPageProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [form, setForm] = useState({
    nickname: '',
    email: '',
    interests: [] as string[],
    referralCode: ''
  });

  const toggleInterest = (interest: string) => {
    setForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleVerify = async () => {
    if (!form.email) {
      alert('請輸入 Email 以進行 Eco-Auth 驗證！');
      return;
    }
    setIsVerifying(true);
    // Simulated Eco-Auth verification
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsVerifying(false);
    setIsVerified(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isVerified) {
      alert('請先完成 Eco-Auth 驗證！');
      return;
    }

    setIsSubmitting(true);
    await db.addCustomer({
      nickname: form.nickname,
      email: form.email,
      interests: form.interests,
      referralCode: form.referralCode,
      createdAt: Date.now()
    });
    setIsSubmitting(false);
    alert('歡迎加入 CatDogDAO 生態系！您已獲得初始積分獎勵。');
    onComplete();
  };

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white relative overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-[800px] w-full relative z-10">
        <div className="text-center mb-16">
          <div className="px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.4em] mb-8 inline-block">
            Eco-Node Onboarding
          </div>
          <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">
            一般顧客 <span className="text-white">申請加入</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            加入社群，支持您喜愛的創作者與餐廳夥伴。
          </p>
        </div>

        <div className="bg-[#111] border-2 border-white/10 rounded-[48px] p-8 lg:p-16 shadow-2xl relative">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${step >= s ? 'bg-white border-white text-black' : 'border-white/10 text-white/20'}`}>
                  {s}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-white' : 'text-white/20'}`}>
                  {s === 1 ? '個人檔案' : s === 2 ? '興趣偏好' : '驗證登錄'}
                </span>
                {s < 3 && <div className={`w-12 h-[2px] ${step > s ? 'bg-white' : 'bg-white/10'}`}></div>}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-500 text-left">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">會員暱稱 *</label>
                  <input 
                    type="text" 
                    value={form.nickname} 
                    onChange={e => setForm({...form, nickname: e.target.value})} 
                    placeholder="您的數位代號" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-white outline-none text-white font-bold" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">電子郵件 *</label>
                  <input 
                    type="email" 
                    value={form.email} 
                    onChange={e => setForm({...form, email: e.target.value})} 
                    placeholder="example@email.com" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-white outline-none text-white font-bold" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">推薦碼 (可選)</label>
                  <input 
                    type="text" 
                    value={form.referralCode} 
                    onChange={e => setForm({...form, referralCode: e.target.value})} 
                    placeholder="輸入推薦碼獲得額外積分" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-white outline-none text-white font-mono" 
                  />
                </div>
                <button 
                  type="button" 
                  onClick={() => form.nickname && form.email && setStep(2)}
                  className="w-full py-5 bg-white text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
                >
                  下一步：選擇興趣
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-500 text-left">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">選擇您感興趣的領域 (複選)</label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {INTEREST_OPTIONS.map(opt => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleInterest(opt)}
                        className={`py-4 rounded-xl border-2 text-xs font-black transition-all ${form.interests.includes(opt) ? 'bg-white border-white text-black shadow-lg shadow-white/10' : 'bg-black border-white/5 text-white/40 hover:border-white/20'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-8 rounded-[32px] bg-white/5 border border-white/10 flex items-center gap-6">
                   <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white">
                      <span className="material-symbols-outlined">redeem</span>
                   </div>
                   <p className="text-[11px] font-medium text-white/60 leading-relaxed">
                     完成註冊後，我們將根據您的興趣推薦專屬的外送優惠與創作者內容。
                   </p>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button type="button" onClick={() => setStep(3)} className="flex-[2] py-5 bg-white text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3">
                    下一步：帳號驗證
                    <span className="material-symbols-outlined">vpn_key</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="p-10 rounded-[40px] bg-black border border-white/5 text-center relative overflow-hidden group">
                  {isVerifying && (
                    <div className="absolute inset-0 bg-white/5 animate-scan-line z-20"></div>
                  )}
                  
                  <div className={`w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center border-2 transition-all duration-700 ${isVerified ? 'bg-white border-white text-black' : 'bg-white/5 border-white/10 text-white/20'}`}>
                    <span className={`material-symbols-outlined text-5xl font-black ${isVerifying ? 'animate-spin' : ''}`}>
                      {isVerified ? 'verified' : isVerifying ? 'sync' : 'how_to_reg'}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black italic mb-4 uppercase">Eco-Auth 安全驗證</h4>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto mb-10">
                    系統將發送驗證連結至您的電子郵件，完成後即可啟動您的 Eco-Node。
                  </p>

                  {!isVerified ? (
                    <button 
                      type="button" 
                      onClick={handleVerify} 
                      disabled={isVerifying}
                      className="px-12 py-5 bg-white text-black font-black rounded-2xl shadow-xl shadow-white/10 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined font-black">mail</span>
                      {isVerifying ? '正在發送驗證信...' : '發送 Eco-Auth 驗證信'}
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-white font-black uppercase tracking-widest text-sm py-4 border-y border-white/20">
                      <span className="material-symbols-outlined font-black">check_circle</span>
                      驗證完成：Email 已通過核對
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button 
                    type="submit" 
                    disabled={!isVerified || isSubmitting}
                    className="flex-[2] py-6 bg-white text-black font-black rounded-2xl shadow-2xl shadow-white/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '建立身分中...' : '正式啟動會員協議'}
                    <span className="material-symbols-outlined font-black">celebration</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        <div className="mt-12 text-center">
           <p className="text-[10px] text-white/20 font-black uppercase tracking-[0.4em]">
             Authorized By CatDogDAO Governance Council
           </p>
        </div>
      </div>
    </section>
  );
};

export default JoinCustomerPage;
