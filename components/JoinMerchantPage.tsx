
import React, { useState } from 'react';
import { db, MerchantProfile } from '../services/db';

interface JoinMerchantPageProps {
  onComplete: () => void;
}

const JoinMerchantPage: React.FC<JoinMerchantPageProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [form, setForm] = useState({
    storeName: '',
    region: '',
    cuisineType: '',
    businessId: '',
    webLink: '',
    lineId: '',
    vision: ''
  });

  const handleVerify = async () => {
    if (!form.businessId) {
      alert('請輸入統一編號進行驗證！');
      return;
    }
    setIsVerifying(true);
    // Simulated zk-Verification process for Merchant
    await new Promise(resolve => setTimeout(resolve, 3500));
    setIsVerifying(false);
    setIsVerified(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isVerified) {
      alert('請先完成店面資格驗證！');
      return;
    }

    setIsSubmitting(true);
    await db.addMerchant({
      ...form,
      createdAt: Date.now()
    });
    setIsSubmitting(false);
    alert('商家申請已提交！我們將儘速處理您的節點連線。');
    onComplete();
  };

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white relative overflow-hidden flex flex-col items-center">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-[800px] w-full relative z-10">
        <div className="text-center mb-16">
          <div className="px-5 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black uppercase tracking-[0.4em] mb-8 inline-block">
            Merchant Node Registration
          </div>
          <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">
            餐廳業者 <span className="text-secondary">申請加入</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium">
            共同建構去中心化的美食供應鏈與數位支付協議。
          </p>
        </div>

        <div className="bg-[#111] border-2 border-secondary/20 rounded-[48px] p-8 lg:p-16 shadow-2xl relative">
          {/* Progress Bar */}
          <div className="flex justify-between items-center mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border-2 transition-all ${step >= s ? 'bg-secondary border-secondary text-black' : 'border-white/10 text-white/20'}`}>
                  {s}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest ${step >= s ? 'text-white' : 'text-white/20'}`}>
                  {s === 1 ? '店面資料' : s === 2 ? '營運願景' : '資質驗證'}
                </span>
                {s < 3 && <div className={`w-12 h-[2px] ${step > s ? 'bg-secondary' : 'bg-white/10'}`}></div>}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">店家名稱 *</label>
                  <input 
                    type="text" 
                    value={form.storeName} 
                    onChange={e => setForm({...form, storeName: e.target.value})} 
                    placeholder="例如：賽博拉麵 2077" 
                    className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-secondary outline-none text-white font-bold" 
                    required 
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">地區 *</label>
                    <input 
                      type="text" 
                      value={form.region} 
                      onChange={e => setForm({...form, region: e.target.value})} 
                      placeholder="例如：新北市" 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-secondary outline-none text-white font-bold" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">料理類別 *</label>
                    <input 
                      type="text" 
                      value={form.cuisineType} 
                      onChange={e => setForm({...form, cuisineType: e.target.value})} 
                      placeholder="例如：日式料理" 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-secondary outline-none text-white font-bold" 
                      required 
                    />
                  </div>
                </div>
                <button 
                  type="button" 
                  onClick={() => form.storeName && form.region && form.cuisineType && setStep(2)}
                  className="w-full py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                >
                  下一步：填寫營運願景
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">官方網站 / 社群</label>
                    <input 
                      type="text" 
                      value={form.webLink} 
                      onChange={e => setForm({...form, webLink: e.target.value})} 
                      placeholder="https://..." 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-[10px] focus:border-secondary outline-none text-white font-mono" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">店家 LINE ID</label>
                    <input 
                      type="text" 
                      value={form.lineId} 
                      onChange={e => setForm({...form, lineId: e.target.value})} 
                      placeholder="LINE ID" 
                      className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-secondary outline-none text-white font-bold" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">對於 DAO 的期望與願景</label>
                  <textarea 
                    value={form.vision} 
                    onChange={e => setForm({...form, vision: e.target.value})} 
                    placeholder="描述您希望如何透過 CatDogDAO 改善營運..." 
                    className="w-full h-32 bg-black border border-white/10 rounded-2xl px-6 py-5 text-sm focus:border-secondary outline-none text-white resize-none font-medium leading-relaxed" 
                  />
                </div>
                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(1)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button type="button" onClick={() => setStep(3)} className="flex-[2] py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                    下一步：資質驗證
                    <span className="material-symbols-outlined">verified_user</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-500">
                <div className="p-10 rounded-[40px] bg-black border border-white/5 text-center relative overflow-hidden group">
                  {isVerifying && (
                    <div className="absolute inset-0 bg-secondary/5 animate-scan-line z-20"></div>
                  )}
                  
                  <div className={`w-24 h-24 rounded-full mx-auto mb-8 flex items-center justify-center border-2 transition-all duration-700 ${isVerified ? 'bg-secondary border-secondary text-black' : 'bg-white/5 border-white/10 text-white/20'}`}>
                    <span className={`material-symbols-outlined text-5xl font-black ${isVerifying ? 'animate-spin' : ''}`}>
                      {isVerified ? 'store' : isVerifying ? 'sync' : 'domain_verification'}
                    </span>
                  </div>

                  <h4 className="text-2xl font-black italic mb-4 uppercase tracking-tighter">Merchant zk-Verification</h4>
                  
                  <div className="max-w-xs mx-auto mb-10">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2 block text-left mb-2">統一編號 (用於資格檢核)</label>
                    <input 
                      type="text" 
                      value={form.businessId} 
                      onChange={e => setForm({...form, businessId: e.target.value})} 
                      placeholder="輸入 8 位數統編" 
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-center text-lg font-mono tracking-widest focus:border-secondary outline-none text-white" 
                    />
                  </div>

                  {!isVerified ? (
                    <button 
                      type="button" 
                      onClick={handleVerify} 
                      disabled={isVerifying}
                      className="px-12 py-5 bg-secondary text-black font-black rounded-2xl shadow-xl shadow-secondary/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3 mx-auto disabled:opacity-50"
                    >
                      <span className="material-symbols-outlined font-black">security</span>
                      {isVerifying ? '正在檢索商業登記資料...' : '執行店面資質驗證'}
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-2 text-secondary font-black uppercase tracking-widest text-sm py-4 border-y border-secondary/20">
                      <span className="material-symbols-outlined font-black">verified</span>
                      驗證成功：店面營運狀態合法
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={() => setStep(2)} className="flex-1 py-5 bg-white/5 border border-white/10 text-white font-black rounded-2xl hover:bg-white/10 transition-all">上一步</button>
                  <button 
                    type="submit" 
                    disabled={!isVerified || isSubmitting}
                    className="flex-[2] py-6 bg-secondary text-black font-black rounded-2xl shadow-2xl shadow-secondary/30 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? '節點寫入中...' : '正式成為 Source Hub'}
                    <span className="material-symbols-outlined font-black">share_location</span>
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

export default JoinMerchantPage;
