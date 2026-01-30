
import React, { useState, useEffect, useRef } from 'react';
import { db, VideoData } from '../services/db';
import { GoogleGenAI } from "@google/genai";

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('最新動態');
  const [siteMessage, setSiteMessage] = useState('');
  
  // Multiple book support
  const [editingBookId, setEditingBookId] = useState('book1');
  const [bookContent, setBookContent] = useState('');
  
  const [isSaving, setIsSaving] = useState(false);
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);
  
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const getBookLabel = (id: string) => {
    switch (id) {
      case 'book1': return '《我因你們的放棄而成功》';
      case 'book2': return '《因為我們沒有錢所以我們會成功》';
      case 'book3': return '《阿貓阿狗 DAO 全方位戰略發展報告書》';
      default: return '';
    }
  };

  useEffect(() => {
    const loadData = async () => {
      const vList = await db.getVideos();
      setVideos(vList);
      const config = await db.getHeroConfig();
      setSiteMessage(config.heroMessage);
    };
    loadData();
  }, []);

  useEffect(() => {
    const loadBook = async () => {
      const bookConfig = await db.getBookConfig(editingBookId);
      setBookContent(bookConfig.content || '');
    };
    loadBook();
  }, [editingBookId]);

  const handlePdfImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      alert('請上傳有效的 PDF 文件');
      return;
    }

    setIsProcessingPdf(true);
    const reader = new FileReader();

    reader.onloadend = async () => {
      try {
        const base64Data = (reader.result as string).split(',')[1];
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [
            {
              parts: [
                {
                  inlineData: {
                    data: base64Data,
                    mimeType: 'application/pdf'
                  }
                },
                {
                  text: `請解析這份 PDF 文件的內容，並將其轉換為適合書籍排版的 HTML 格式。
                  當前正在編輯的書籍是：${getBookLabel(editingBookId)}。
                  請確保：1. 使用 <h1> 作為大標題。2. 使用 <p> 作為正文段落。3. 使用 <strong> 標記重要文字。4. 保持文字原始的繁體中文內容。5. 輸出的 HTML 必須直接用於 dangerouslySetInnerHTML。`
                }
              ]
            }
          ]
        });

        const htmlResult = response.text || '';
        const cleanedHtml = htmlResult.replace(/```html|```/gi, '').trim();
        setBookContent(cleanedHtml);
      } catch (error) {
        console.error("PDF 解析失敗:", error);
        alert('AI 解析失敗');
      } finally {
        setIsProcessingPdf(false);
        if (pdfInputRef.current) pdfInputRef.current.value = '';
      }
    };

    reader.readAsDataURL(file);
  };

  const handleAddVideo = async () => {
    if (!newUrl || !newTitle) return;
    setIsSaving(true);
    let embedUrl = newUrl;
    if (newUrl.includes('watch?v=')) {
      const vid = newUrl.split('v=')[1]?.split('&')[0];
      embedUrl = `https://www.youtube.com/embed/${vid}`;
    }
    await db.addVideo({ url: embedUrl, title: newTitle, category: newCategory, author: 'Admin', createdAt: Date.now() });
    const updated = await db.getVideos();
    setVideos(updated);
    setNewUrl('');
    setNewTitle('');
    setIsSaving(false);
  };

  const handleDeleteVideo = async (id: string) => {
    await db.deleteVideo(id);
    const updated = await db.getVideos();
    setVideos(updated);
  };

  const handleUpdateBook = async () => {
    setIsSaving(true);
    await db.updateBookConfig(editingBookId, bookContent);
    setIsSaving(false);
    alert(`${getBookLabel(editingBookId)}內容已同步！`);
  };

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-black text-left">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-[24px] bg-primary text-black flex items-center justify-center relative shadow-[0_0_30px_rgba(242,127,13,0.3)]">
              <span className="material-symbols-outlined text-4xl font-black">database</span>
            </div>
            <div>
              <h2 className="text-4xl font-black italic tracking-tighter">後台管理 <span className="text-primary">協議</span></h2>
              <p className="text-white/40 text-sm font-bold uppercase tracking-widest">Authorized Access • Node Secure</p>
            </div>
          </div>
          <button onClick={onLogout} className="px-8 py-3 bg-white/5 border border-white/10 text-white font-black rounded-xl hover:bg-red-500/20 transition-all">
            斷開連線
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Video Management */}
          <div className="p-10 rounded-[40px] bg-[#111] border border-white/5 space-y-8">
            <h3 className="text-2xl font-black italic flex items-center gap-3">
               <span className="material-symbols-outlined text-secondary">movie</span> 影音資料庫
            </h3>
            <div className="space-y-4 p-6 rounded-3xl bg-black border border-white/5">
              <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="影片標題" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none text-white" />
              <input type="text" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="YouTube URL" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:border-secondary outline-none text-white" />
              <button onClick={handleAddVideo} disabled={isSaving} className="w-full py-4 bg-secondary text-black font-black rounded-xl hover:scale-[1.02] disabled:opacity-50 transition-all">寫入資料庫</button>
            </div>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {videos.map(v => (
                <div key={v.id} className="p-4 rounded-2xl bg-black border border-white/5 flex items-center justify-between group">
                  <span className="text-sm font-black text-white">{v.title}</span>
                  <button onClick={() => v.id && handleDeleteVideo(v.id)} className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><span className="material-symbols-outlined">delete</span></button>
                </div>
              ))}
            </div>
          </div>

          {/* Book Content Management */}
          <div className="p-10 rounded-[40px] bg-[#111] border border-white/5 space-y-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-2xl font-black italic flex items-center gap-3">
                 <span className="material-symbols-outlined text-primary">menu_book</span> 書籍內容編輯
              </h3>
              <div>
                 <input type="file" ref={pdfInputRef} onChange={handlePdfImport} accept="application/pdf" className="hidden" />
                 <button onClick={() => pdfInputRef.current?.click()} disabled={isProcessingPdf} className="flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/30 text-primary text-[10px] font-black uppercase rounded-lg">
                    <span className="material-symbols-outlined text-sm">picture_as_pdf</span> AI 導入
                 </button>
              </div>
            </div>

            {/* Book Tabs */}
            <div className="flex gap-2 p-1 bg-black rounded-xl border border-white/5">
              <button 
                onClick={() => setEditingBookId('book1')} 
                className={`flex-1 py-3 rounded-lg text-[9px] font-black uppercase transition-all ${editingBookId === 'book1' ? 'bg-primary text-black' : 'text-white/40 hover:text-white'}`}
              >
                第一本
              </button>
              <button 
                onClick={() => setEditingBookId('book2')} 
                className={`flex-1 py-3 rounded-lg text-[9px] font-black uppercase transition-all ${editingBookId === 'book2' ? 'bg-secondary text-black' : 'text-white/40 hover:text-white'}`}
              >
                第二本
              </button>
              <button 
                onClick={() => setEditingBookId('book3')} 
                className={`flex-1 py-3 rounded-lg text-[9px] font-black uppercase transition-all ${editingBookId === 'book3' ? 'bg-blue-500 text-black' : 'text-white/40 hover:text-white'}`}
              >
                第三本
              </button>
            </div>
            
            <div className="space-y-4">
              <textarea 
                value={bookContent}
                onChange={(e) => setBookContent(e.target.value)}
                className="w-full h-[400px] bg-black border border-white/10 rounded-2xl p-6 text-sm focus:border-primary outline-none resize-none font-medium text-white custom-scrollbar leading-relaxed"
              />
              <button onClick={handleUpdateBook} disabled={isSaving || isProcessingPdf} className={`w-full py-5 font-black rounded-xl transition-all shadow-xl ${editingBookId === 'book1' ? 'bg-primary text-black' : (editingBookId === 'book2' ? 'bg-secondary text-black' : 'bg-blue-500 text-black')}`}>
                同步至{getBookLabel(editingBookId)}
              </button>
            </div>
          </div>
        </div>
      </div>
      <style>{`.custom-scrollbar::-webkit-scrollbar { width: 6px; } .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }`}</style>
    </section>
  );
};

export default AdminDashboard;
