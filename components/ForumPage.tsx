
import React, { useState, useEffect } from 'react';
import { db, ThreadData } from '../services/db';
import { GoogleGenAI } from "@google/genai";

const CATEGORIES = ['全部', '跑單攻略', '技術交流', 'DAO 提案', '生活閒談'] as const;

const ForumPage: React.FC = () => {
  const [threads, setThreads] = useState<ThreadData[]>([]);
  const [filter, setFilter] = useState<typeof CATEGORIES[number]>('全部');
  const [loading, setLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState<ThreadData['category']>('跑單攻略');
  const [aiSummary, setAiSummary] = useState('正在同步最新情報...');

  useEffect(() => {
    fetchThreads();
    generateAiSummary();
  }, []);

  const fetchThreads = async () => {
    setLoading(true);
    const list = await db.getThreads();
    setThreads(list);
    setLoading(false);
  };

  const generateAiSummary = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "請根據 CatDogDAO 論壇目前的話題（跑單、技術、提案），撰寫一段簡短且具賽博龐克風格的『今日情報摘要』，約 50 字。",
      });
      setAiSummary(response.text?.trim() || '情報鎖定中...');
    } catch (e) {
      setAiSummary('情報鏈接中斷。');
    }
  };

  const handlePost = async () => {
    if (!newTitle || !newContent) return;
    setIsPosting(true);
    await db.addThread({
      title: newTitle,
      content: newContent,
      category: newCategory,
      author: 'Anonymous_Courier',
      authorRole: 'Runner Node',
      replies: 0,
      views: 1,
      createdAt: Date.now()
    });
    setNewTitle('');
    setNewContent('');
    setIsPosting(false);
    fetchThreads();
  };

  const filteredThreads = filter === '全部' ? threads : threads.filter(t => t.category === filter);

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-background-dark text-white text-left">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header & AI Intelligence Bar */}
        <div className="flex flex-col gap-8 mb-16">
          <div className="flex justify-between items-end">
            <div>
              <div className="px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-4 inline-block">
                Information Hub
              </div>
              <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase">
                數位 <span className="text-primary">論壇</span>
              </h2>
            </div>
            <div className="hidden lg:block text-right">
              <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">Live Nodes Active: 1284</span>
            </div>
          </div>

          <div className="p-6 rounded-[32px] bg-primary/5 border border-primary/20 flex items-center gap-6 shadow-[0_10px_40px_rgba(242,127,13,0.1)]">
             <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary shrink-0 animate-pulse">
                <span className="material-symbols-outlined text-3xl font-black">psychology</span>
             </div>
             <div>
               <p className="text-[10px] font-black text-primary/60 uppercase tracking-widest mb-1 italic">AI 智能摘要：</p>
               <p className="text-sm font-medium text-white/80 leading-relaxed italic">「{aiSummary}」</p>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_350px] gap-12">
          
          {/* Main List */}
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3 mb-8">
              {CATEGORIES.map(c => (
                <button 
                  key={c} 
                  onClick={() => setFilter(c)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${filter === c ? 'bg-primary text-black border-primary shadow-lg shadow-primary/20' : 'bg-white/5 border-white/5 text-white/40 hover:border-white/20'}`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredThreads.map(t => (
                <div key={t.id} className="group p-8 rounded-[32px] bg-card-dark border border-white/5 hover:border-primary/40 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-primary/20 group-hover:bg-primary transition-all"></div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3 items-center">
                      <span className="px-3 py-1 bg-white/5 text-[9px] font-black text-primary border border-primary/20 rounded-md uppercase">{t.category}</span>
                      <span className="text-[10px] font-mono text-white/30 uppercase tracking-tighter">ID: {t.id}</span>
                    </div>
                    <div className="flex gap-4 text-white/30 text-[11px] font-black">
                       <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">chat_bubble</span> {t.replies}</span>
                       <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">visibility</span> {t.views}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors leading-tight italic">{t.title}</h3>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-primary">
                          <span className="material-symbols-outlined text-lg">person</span>
                        </div>
                        <div>
                          <p className="text-xs font-black text-white/80">{t.author}</p>
                          <p className="text-[9px] font-black text-primary uppercase tracking-widest opacity-60">{t.authorRole}</p>
                        </div>
                     </div>
                     <span className="text-[10px] font-mono text-white/20">{new Date(t.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar: Post New Thread */}
          <div className="flex flex-col gap-8">
            <div className="p-10 rounded-[40px] bg-card-dark border border-white/10 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <span className="material-symbols-outlined text-6xl">edit_note</span>
               </div>
               <h3 className="text-2xl font-black italic mb-8 flex items-center gap-3 uppercase">
                 <span className="material-symbols-outlined text-primary">send</span> 發布情報
               </h3>
               
               <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">討論分類</label>
                    <select 
                      value={newCategory} 
                      onChange={(e) => setNewCategory(e.target.value as any)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none text-white"
                    >
                      {CATEGORIES.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">標題</label>
                    <input 
                      type="text" 
                      placeholder="請輸入討論標題..." 
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none text-white font-bold"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/30 uppercase tracking-widest px-2">內容</label>
                    <textarea 
                      placeholder="詳細說明您的情報或問題..." 
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      className="w-full h-32 bg-black border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-primary outline-none text-white resize-none font-medium leading-relaxed"
                    />
                  </div>

                  <button 
                    onClick={handlePost}
                    disabled={isPosting}
                    className="w-full py-4 bg-primary text-black font-black rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined font-black">rocket_launch</span>
                    {isPosting ? '同步中...' : '發射至情報中心'}
                  </button>
               </div>
            </div>

            <div className="p-8 rounded-[40px] bg-secondary/5 border border-secondary/20">
               <h4 className="text-sm font-black italic text-secondary mb-4 uppercase flex items-center gap-2">
                 <span className="material-symbols-outlined text-lg">verified</span> 社群規則協議
               </h4>
               <ul className="text-[11px] font-medium text-white/40 space-y-3 list-disc pl-4">
                 <li>保持友善，禁止對夥伴進行人身攻擊。</li>
                 <li>嚴禁發布虛假跑單數據。</li>
                 <li>DAO 提案請遵循格式規範。</li>
                 <li>AI 助手會自動監控異常活動。</li>
               </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ForumPage;
