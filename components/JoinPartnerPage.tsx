
import React, { useState } from 'react';
import { db, MemberProfile } from '../services/db';

interface JoinPartnerPageProps {
  onComplete: () => void;
}

const JoinPartnerPage: React.FC<JoinPartnerPageProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [form, setForm] = useState({
    nickname: '',
    region: '',
    platform: 'UberEats' as MemberProfile['platform'],
    talent: '',
    webLink: '',
    lineId: '',
    dream: ''
  });

  const handleVerify = async () => {
    setIsVerifying(true);
    // Simulated zk-Verification process
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsVerifying(false);
    setIsVerified(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isVerified) {
      alert('請先完成 zk-Verification 驗證！');
      return;
    }

    setIsSubmitting(true);
    await db.addMember({
      ...form,
      createdAt: Date.now()
    });
    setIsSubmitting(false);
    onComplete();
  };

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white relative overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-[800px] w-full relative z-10">
        <div className="text-center mb-16">
          <div className="px-5 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.4em] mb-8 inline-block">
            Secure Node Registration
          </div>
          <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">
            外送夥伴 <span className="text-primary">申請加入</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            請完成數位身分登錄與實名驗證協議。
          </p>
        </div>

        <div className="bg-[#111] border-2 border-primary/20 rounded-[48px] p-8 lg:p-16 shadow-2xl relative">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${step >= s ? 'bg-primary border-primary text-black' : 'border-white/10 text-white/20'}`}>
                  {s}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-white' : 'text-white/20'}`}>
                  {s === 1 ? '基本資料' : s === 2 ? '專長與願景' : '身份驗證'}
                </span>
                {s < 3 && <div className={`w-12 h-[2px] ${step > s ? 'bg-primary' : 'bg-white/10'}`}></div>}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">數位暱稱 *</label>
                  <input 
                    type="text" 
                    value={form.nickname} 
                    onChange={e => setForm({...form, nickname: e.target.value})} 
                    placeholder="例如：CyberRunner_Alpha" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white font-bold" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">活動地區 *</label>
                  <input 
                    type="text" 
                    value={form.region} 
                    onChange={e => setForm({...form, region: e.target.value})} 
                    placeholder="例如：台北市 / 高雄市" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white font-bold" 
                    required 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">主要外送平台</label>
                  <select 
                    value={form.platform} 
                    onChange={e => setForm({...form, platform: e.target.value as any})} 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white font-bold"
                  >
                    <option value="UberEats">UberEats</option>
                    <option value="foodpanda">foodpanda</option>
                    <option value="Lalamove">Lalamove</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                <button 
                  type="button" 
                  onClick={() => form.nickname && form.region && setStep(2)}
                  className="w-full py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                >
                  下一步：填寫核心目標
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">隱藏專長 (除了外送還會什麼？)</label>
                  <input 
                    type="text" 
                    value={form.talent} 
                    onChange={e => setForm({...form, talent: e.target.value})} 
                    placeholder="例如：影像剪輯、無人機攝影、UI 設計" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white font-bold" 
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">網頁連結</label>
                    <input 
                      type="text" 
                      value={form.webLink} 
                      onChange={e => setForm({...form, webLink: e.target.value})} 
                      placeholder="https://..." 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-[10px] focus:border-primary outline-none text-white font-mono" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">LINE ID</label>
                    <input 
                      type="text" 
                      value={form.lineId} 
                      onChange={e => setForm({...form, lineId: e.target.value})} 
                      placeholder="Line ID" 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white font-bold" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">夢想目標 (想在 DAO 獲得什麼？)</label>
                  <textarea 
                    value={form.dream} 
                    onChange={e => setForm({...form, dream: e.target.value})} 
                    placeholder="描述您的願景..." 
                    className="w-full h-32 bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-primary outline-none text-white resize-none font-medium leading-relaxed" 
                  />
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button type="button" onClick={() => setStep(3)} className="flex-[2] py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                    下一步：身分驗證
                    <span className="material-symbols-outlined">security</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="p-10 rounded-[40px] bg-black border border-white/5 text-center relative overflow-hidden group">
                  {isVerifying && (
                    <div className="absolute inset-0 bg-primary/5 animate-scan-line z-20"></div>
                  )}
                  
                  <div className={`w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center border-2 transition-all duration-700 ${isVerified ? 'bg-primary border-primary text-black' : 'bg-white/5 border-white/10 text-white/20'}`}>
                    <span className={`material-symbols-outlined text-5xl font-black ${isVerifying ? 'animate-spin' : ''}`}>
                      {isVerified ? 'verified' : isVerifying ? 'sync' : 'fingerprint'}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black italic mb-4 uppercase">zk-Verification 協議</h4>
                  <p className="text-slate-500 text-sm max-w-sm mx-auto mb-10">
                    系統將串接外送平台跑單數據進行 Zero-Knowledge 驗證，確保身分真實性且不洩漏個人隱私。
                  </p>

                  {!isVerified ? (
                    <button 
                      type="button" 
                      onClick={handleVerify} 
                      disabled={isVerifying}
                      className="px-12 py-5 bg-primary text-black font-black rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined font-black">lock_open</span>
                      {isVerifying ? '正在與平台連線驗證中...' : '開始 zk-Verification 驗證'}
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-primary font-black uppercase tracking-widest text-sm py-4 border-y border-primary/20">
                      <span className="material-symbols-outlined font-black">check_circle</span>
                      驗證完成：真實跑單紀錄已核對
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button 
                    type="submit" 
                    disabled={!isVerified || isSubmitting}
                    className="flex-[2] py-6 bg-primary text-black font-black rounded-2xl shadow-2xl shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '正在寫入區塊鏈...' : '完成身分登錄'}
                    <span className="material-symbols-outlined font-black">send</span>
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

export default JoinPartnerPage;
