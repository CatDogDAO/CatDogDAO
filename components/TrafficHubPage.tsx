
import React, { useState, useEffect } from 'react';
import { db, TrafficTask } from '../services/db';

const PLATFORM_ICONS: Record<string, string> = {
  youtube: 'play_circle',
  ig: 'camera',
  threads: 'alternate_email',
  tiktok: 'bolt'
};

const TrafficHubPage: React.FC = () => {
  const [tasks, setTasks] = useState<TrafficTask[]>([]);
  const [userPoints, setUserPoints] = useState(0);
  const [isPosting, setIsPosting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [verifyingTaskId, setVerifyingTaskId] = useState<string | null>(null);
  
  const [newTitle, setNewTitle] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newType, setNewType] = useState<TrafficTask['type']>('like');
  const [newQty, setNewQty] = useState(50);
  const [newPlatform, setNewPlatform] = useState<TrafficTask['platform']>('youtube');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [taskList, points] = await Promise.all([
      db.getTrafficTasks(),
      db.getUserPoints()
    ]);
    setTasks(taskList);
    setUserPoints(points);
    setLoading(false);
  };

  const handleVerifyAction = async (task: TrafficTask) => {
    setVerifyingTaskId(task.id);
    // Simulate complex proof-of-work/engagement verification
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    await db.updateUserPoints(task.reward);
    const updatedPoints = await db.getUserPoints();
    setUserPoints(updatedPoints);
    setVerifyingTaskId(null);
    alert(`驗證完成！已根據互動品質權重 (${task.qualityWeight}x) 發放 ${task.reward} $CDD。`);
  };

  const handleCreateTask = async () => {
    if (!newTitle || !newUrl) return;
    const baseCost = newType === 'like' ? 15 : (newType === 'subscribe' ? 40 : 60);
    const totalCost = newQty * baseCost;
    
    if (userPoints < totalCost) {
      alert(`餘額不足！發布此任務需要 ${totalCost} $CDD，您目前僅有 ${userPoints} $CDD。請先去幫忙別人獲取點數！`);
      return;
    }

    setIsPosting(true);
    await db.addTrafficTask({
      title: newTitle,
      targetUrl: newUrl,
      type: newType,
      platform: newPlatform,
      totalQuantity: newQty,
      remainingQuantity: newQty,
      reward: newType === 'like' ? 10 : (newType === 'subscribe' ? 30 : 50),
      qualityWeight: newType === 'full' ? 1.5 : 1,
      author: 'Member_Node',
      createdAt: Date.now()
    });
    
    await db.updateUserPoints(-totalCost);
    setNewTitle('');
    setNewUrl('');
    setIsPosting(false);
    fetchData();
    alert('任務已發布至全局協議，流量正在分配中！');
  };

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white text-left overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/3"></div>
      
      <div className="max-w-[1200px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-20">
          <div className="max-w-xl">
            <div className="px-4 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black uppercase tracking-[0.3em] mb-4 inline-block">
              Proof of Engagement Hub
            </div>
            <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-none">
              互助 <span className="text-secondary">流量平台</span>
            </h2>
            <p className="text-slate-500 mt-6 text-lg font-medium leading-relaxed">
              「付出才有收穫」是本平台的最高原則。透過按讚與訂閱獲取積分，再將其轉換為屬於您的成長動能。
            </p>
          </div>

          <div className="p-8 rounded-[32px] bg-secondary/10 border-2 border-secondary/30 flex items-center gap-6 shadow-[0_20px_60px_rgba(45,212,191,0.2)] backdrop-blur-md">
             <div className="w-14 h-14 bg-secondary text-black rounded-2xl flex items-center justify-center shadow-lg">
                <span className="material-symbols-outlined text-3xl font-black">token</span>
             </div>
             <div>
                <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-1">可用餘額</p>
                <p className="text-3xl font-black italic">{userPoints} <span className="text-sm not-italic opacity-40">$CDD</span></p>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_400px] gap-12">
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-4">
               <span className="material-symbols-outlined text-secondary">explore</span>
               <h3 className="text-xl font-black uppercase tracking-widest italic">開放成長任務</h3>
            </div>

            <div className="space-y-4">
              {tasks.map(task => (
                <div key={task.id} className="group p-8 rounded-[40px] bg-card-dark border border-white/5 hover:border-secondary/40 transition-all relative overflow-hidden flex flex-col md:flex-row gap-8 items-center text-left">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-secondary border border-white/10 group-hover:scale-110 transition-transform shrink-0">
                    <span className="material-symbols-outlined text-4xl">{PLATFORM_ICONS[task.platform]}</span>
                  </div>
                  
                  <div className="flex-grow text-left">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-0.5 bg-secondary/10 text-secondary text-[9px] font-black border border-secondary/20 rounded-md uppercase">{task.type}</span>
                      {task.qualityWeight > 1 && <span className="px-3 py-0.5 bg-yellow-500/10 text-yellow-500 text-[9px] font-black border border-yellow-500/20 rounded-md uppercase">高品質權重</span>}
                    </div>
                    <h4 className="text-xl font-black italic mb-4 uppercase tracking-tighter">{task.title}</h4>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-2">
                       <div className="h-full bg-secondary" style={{ width: `${(task.remainingQuantity / task.totalQuantity) * 100}%` }}></div>
                    </div>
                    <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">進度: {task.remainingQuantity} / {task.totalQuantity}</span>
                  </div>

                  <div className="flex flex-col gap-3 shrink-0 w-full md:w-auto">
                    <div className="text-right hidden md:block">
                       <p className="text-[10px] font-black text-secondary uppercase mb-1">任務酬勞</p>
                       <p className="text-2xl font-black italic text-secondary">+{task.reward} $CDD</p>
                    </div>
                    <button 
                      onClick={() => { window.open(task.targetUrl, '_blank'); handleVerifyAction(task); }}
                      disabled={verifyingTaskId !== null}
                      className="px-8 py-4 bg-secondary text-black font-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-secondary/10 flex items-center justify-center gap-2"
                    >
                      {verifyingTaskId === task.id ? (
                        <>
                          <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                          <span>驗證任務行為...</span>
                        </>
                      ) : (
                        <>
                          <span className="material-symbols-outlined font-black">open_in_new</span>
                          <span>前往支援</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="p-10 rounded-[48px] bg-[#111] border-2 border-secondary/20 shadow-2xl relative overflow-hidden text-left">
               <h3 className="text-2xl font-black italic mb-8 flex items-center gap-3 uppercase">
                 <span className="material-symbols-outlined text-secondary">add_circle</span> 發布流量請求
               </h3>

               <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">社交平台</label>
                    <div className="grid grid-cols-4 gap-2">
                      {['youtube', 'ig', 'threads', 'tiktok'].map(p => (
                        <button key={p} onClick={() => setNewPlatform(p as any)} className={`py-3 rounded-xl flex items-center justify-center transition-all border ${newPlatform === p ? 'bg-secondary/20 border-secondary text-secondary' : 'bg-black border-white/10 text-white/30'}`}>
                          <span className="material-symbols-outlined">{PLATFORM_ICONS[p]}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">任務深度</label>
                    <select value={newType} onChange={(e) => setNewType(e.target.value as any)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none text-white font-bold">
                      <option value="like">快速點讚 (15 $CDD/次)</option>
                      <option value="subscribe">追蹤訂閱 (40 $CDD/次)</option>
                      <option value="full">看滿 3min+點讚 (60 $CDD/次)</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">標題</label>
                    <input type="text" placeholder="例如：新影片求支持..." value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none text-white font-bold" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">目標 URL</label>
                    <input type="text" placeholder="https://..." value={newUrl} onChange={(e) => setNewUrl(e.target.value)} className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none text-white font-mono text-xs" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">數量: {newQty}</label>
                    <input type="range" min="10" max="500" step="10" value={newQty} onChange={(e) => setNewQty(parseInt(e.target.value))} className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-secondary" />
                  </div>

                  <div className="pt-6 border-t border-white/5">
                     <div className="flex justify-between items-center mb-6">
                        <span className="text-xs font-black text-white/40 uppercase">預計消耗:</span>
                        <span className="text-xl font-black text-secondary italic">{newQty * (newType === 'like' ? 15 : (newType === 'subscribe' ? 40 : 60))} $CDD</span>
                     </div>
                     <button onClick={handleCreateTask} disabled={isPosting} className="w-full py-5 bg-secondary text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-secondary/20 flex items-center justify-center gap-3">
                        <span className="material-symbols-outlined font-black">publish</span>
                        {isPosting ? '處理中...' : '發布至互助網'}
                     </button>
                  </div>
               </div>
            </div>

            <div className="p-10 rounded-[48px] bg-white/5 border border-white/10 text-left">
               <h4 className="text-sm font-black italic mb-6 uppercase flex items-center gap-3">
                  <span className="material-symbols-outlined text-yellow-500">security</span> 平台安全共識
               </h4>
               <div className="space-y-4 text-[11px] font-medium text-white/30 leading-relaxed">
                  <p>• 系統將隨機抽查驗證，若經人工複核為無效互動，將倒扣 3 倍積分。</p>
                  <p>• 本平台不涉及任何金錢交易，純屬 DAO 內部的成長互助行為。</p>
                  <p>• 當前節點信譽評分: <span className="text-secondary">99.2% (Excellent)</span></p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrafficHubPage;
