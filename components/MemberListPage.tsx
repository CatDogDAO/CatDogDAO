
import React, { useState, useEffect } from 'react';
import { db, MemberProfile } from '../services/db';

const PLATFORM_STYLES: Record<string, { color: string, border: string, bg: string, icon: string }> = {
  UberEats: { color: 'text-[#06C167]', border: 'border-[#06C167]/30', bg: 'bg-[#06C167]/5', icon: 'local_shipping' },
  foodpanda: { color: 'text-[#D70F64]', border: 'border-[#D70F64]/30', bg: 'bg-[#D70F64]/5', icon: 'restaurant' },
  Lalamove: { color: 'text-[#F68B1E]', border: 'border-[#F68B1E]/30', bg: 'bg-[#F68B1E]/5', icon: 'speed' },
  其他: { color: 'text-primary', border: 'border-primary/30', bg: 'bg-primary/5', icon: 'poker_chip' }
};

const MemberListPage: React.FC = () => {
  const [members, setMembers] = useState<MemberProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [showJoinForm, setShowJoinForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [nickname, setNickname] = useState('');
  const [region, setRegion] = useState('');
  const [platform, setPlatform] = useState<MemberProfile['platform']>('UberEats');
  const [talent, setTalent] = useState('');
  const [webLink, setWebLink] = useState('');
  const [lineId, setLineId] = useState('');
  const [dream, setDream] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    const list = await db.getMembers();
    setMembers(list);
    setLoading(false);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname || !region) {
      alert('請填寫必填欄位！');
      return;
    }

    setIsSubmitting(true);
    await db.addMember({
      nickname,
      region,
      platform,
      talent,
      webLink,
      lineId,
      dream,
      createdAt: Date.now()
    });

    setNickname('');
    setRegion('');
    setTalent('');
    setWebLink('');
    setLineId('');
    setDream('');
    
    setIsSubmitting(false);
    setShowJoinForm(false);
    fetchMembers();
    alert('身分憑證已成功發布至集結地！');
  };

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white text-left relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
         <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full"></div>
         <div className="absolute bottom-1/4 -left-20 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full"></div>
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
          <div className="max-w-2xl">
            <div className="px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 inline-block">
              Network Protocol v2.5
            </div>
            <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase mb-6 leading-none">
              會員 <span className="text-primary">集結地</span>
            </h2>
            <p className="text-slate-500 text-lg font-medium leading-relaxed">
              這裡是 CatDogDAO 的數位核心。我們不只是外送員，我們更是身懷絕技的隱士。在此發布您的身分憑證，連結未來的無限可能。
            </p>
          </div>
          
          <button 
            onClick={() => setShowJoinForm(!showJoinForm)}
            className="px-10 py-5 bg-primary text-black font-black rounded-2xl shadow-[0_15px_30px_rgba(242,127,13,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shrink-0"
          >
            <span className="material-symbols-outlined font-black">{showJoinForm ? 'close' : 'person_add'}</span>
            {showJoinForm ? '取消發布' : '立即集結'}
          </button>
        </div>

        {showJoinForm && (
          <div className="mb-20 p-12 rounded-[48px] bg-[#111] border-2 border-primary/20 shadow-2xl animate-in slide-in-from-top-10 duration-500">
             <div className="flex items-center gap-4 mb-10 text-primary">
                <span className="material-symbols-outlined text-4xl font-black">badge</span>
                <h3 className="text-3xl font-black italic uppercase tracking-tighter">登錄數位身分協議</h3>
             </div>

             <form onSubmit={handleJoin} className="grid md:grid-cols-2 gap-10 text-left">
                <div className="space-y-6 text-left">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">數位暱稱 *</label>
                      <input type="text" value={nickname} onChange={e => setNickname(e.target.value)} placeholder="CyberRunner_Alpha" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-bold" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">活動地區 *</label>
                      <input type="text" value={region} onChange={e => setRegion(e.target.value)} placeholder="例如：台北市 / 高雄市" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-bold" required />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">外送平台</label>
                      <select value={platform} onChange={e => setPlatform(e.target.value as any)} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-bold">
                         <option value="UberEats">UberEats</option>
                         <option value="foodpanda">foodpanda</option>
                         <option value="Lalamove">Lalamove</option>
                         <option value="其他">其他</option>
                      </select>
                   </div>
                   <div className="space-y-2 text-left">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">隱藏專長 (除了外送還會什麼？)</label>
                      <input type="text" value={talent} onChange={e => setTalent(e.target.value)} placeholder="例如：音樂製作、3D 建模、程式開發" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-bold" />
                   </div>
                </div>

                <div className="space-y-6 text-left">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">網頁連結</label>
                      <input type="text" value={webLink} onChange={e => setWebLink(e.target.value)} placeholder="https://your-portfolio.com" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-mono text-xs" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">Line ID</label>
                      <input type="text" value={lineId} onChange={e => setLineId(e.target.value)} placeholder="私下聯繫 ID" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white font-bold" />
                   </div>
                   <div className="space-y-2 text-left">
                      <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">夢想目標 (想在 DAO 獲得什麼？)</label>
                      <textarea value={dream} onChange={e => setDream(e.target.value)} placeholder="我想在這裡尋找志同道合的創業夥伴..." className="w-full h-[142px] bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:border-primary outline-none text-white resize-none font-medium leading-relaxed" />
                   </div>
                </div>

                <div className="md:col-span-2 pt-6 border-t border-white/5 flex justify-end">
                   <button 
                     type="submit" 
                     disabled={isSubmitting}
                     className="px-20 py-5 bg-primary text-black font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center gap-3 disabled:opacity-50"
                   >
                     {isSubmitting ? '正在寫入區塊...' : '發布身分憑證'}
                     <span className="material-symbols-outlined font-black">send</span>
                   </button>
                </div>
             </form>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
           {members.map(member => {
             const style = PLATFORM_STYLES[member.platform] || PLATFORM_STYLES['其他'];
             return (
               <div key={member.id} className="group relative bg-card-dark rounded-[40px] border border-white/5 p-10 hover:border-primary/40 transition-all duration-500 hover:-translate-y-3 overflow-hidden text-left">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent group-hover:via-primary transition-all"></div>
                  
                  <div className="flex justify-between items-start mb-8">
                     <div className={`w-16 h-16 rounded-2xl ${style.bg} flex items-center justify-center ${style.color} border ${style.border}`}>
                        <span className="material-symbols-outlined text-4xl">{style.icon}</span>
                     </div>
                     <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-lg ${style.bg} ${style.color} border ${style.border}`}>
                        {member.platform}
                     </span>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-2xl font-black italic mb-1 uppercase tracking-tighter">{member.nickname}</h3>
                    <div className="flex items-center gap-2 text-white/40 text-xs">
                       <span className="material-symbols-outlined text-sm">location_on</span>
                       {member.region}
                    </div>
                  </div>

                  <div className="space-y-6 pt-6 border-t border-white/5">
                     <div>
                        <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 italic">隱藏專長</p>
                        <p className="text-sm font-bold text-white/90 leading-snug">{member.talent || '尚未登記專長'}</p>
                     </div>
                     
                     <div>
                        <p className="text-[10px] font-black text-secondary uppercase tracking-widest mb-2 italic">夢想願景</p>
                        <p className="text-xs font-medium text-white/50 leading-relaxed italic line-clamp-3">
                          「{member.dream || '正在勾勒數位夢想中...'}」
                        </p>
                     </div>

                     <div className="pt-6 grid grid-cols-2 gap-3">
                        {member.webLink ? (
                          <a href={member.webLink.startsWith('http') ? member.webLink : `https://${member.webLink}`} target="_blank" rel="noopener noreferrer" className="px-4 py-3 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all border border-white/5">
                             <span className="material-symbols-outlined">link</span>
                          </a>
                        ) : (
                          <div className="px-4 py-3 bg-white/2 rounded-xl flex items-center justify-center text-white/10 border border-white/5 grayscale">
                             <span className="material-symbols-outlined">link_off</span>
                          </div>
                        )}
                        <button 
                          onClick={() => alert(`LINE ID: ${member.lineId || '隱藏'}`)}
                          className="px-4 py-3 bg-white/5 rounded-xl flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                        >
                           <span className="material-symbols-outlined">chat_bubble</span>
                        </button>
                     </div>
                  </div>

                  <div className="absolute bottom-6 right-8 opacity-10 pointer-events-none">
                     <span className="text-[8px] font-mono font-black uppercase">NODE_STATUS: ONLINE</span>
                  </div>
               </div>
             );
           })}
        </div>

        {members.length === 0 && (
          <div className="py-40 text-center opacity-20 italic">
             <span className="material-symbols-outlined text-6xl mb-4 block">groups_3</span>
             目前節點已全數鎖定，等待新夥伴集結...
          </div>
        )}

      </div>
    </section>
  );
};

export default MemberListPage;
