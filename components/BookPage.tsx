
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';

interface BookPageProps {
  bookId: string;
}

const BookPage: React.FC<BookPageProps> = ({ bookId }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [zoom, setZoom] = useState(100);

  const getBookMetadata = () => {
    switch (bookId) {
      case 'book2':
        return {
          filename: '因為我們沒有錢所以我們會成功.pdf',
          docId: 'CDD-PDF-2024-MONEY-LESS',
          footer: '「因為我們沒有錢所以我們會成功」協議文獻',
          accentColor: '#2dd4bf'
        };
      case 'book3':
        return {
          filename: '阿貓阿狗_DAO_全方位戰略發展報告書.pdf',
          docId: 'CDD-STRATEGY-2025-ALPHA',
          footer: '「阿貓阿狗 DAO 全方位戰略發展報告書」核心機密文獻',
          accentColor: '#60a5fa'
        };
      default:
        return {
          filename: '我因你們的放棄而成功.pdf',
          docId: 'CDD-PDF-2024-SECURED-V1',
          footer: '「我因你們的放棄而成功」協議文獻',
          accentColor: '#f27f0d'
        };
    }
  };

  const meta = getBookMetadata();

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const config = await db.getBookConfig(bookId);
      setContent(config.content || '');
      setLoading(false);
    };
    fetchContent();
  }, [bookId]);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-[#1e1e1e]">
        <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <section className="w-full h-[calc(100vh-72px)] bg-[#1e1e1e] flex flex-col mt-[72px] overflow-hidden text-white">
      <div className="w-full h-12 bg-[#2d2d2d] border-b border-black/30 flex items-center justify-between px-4 z-40 shadow-lg shrink-0">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl font-bold" style={{ color: meta.accentColor }}>description</span>
            <span className="text-white/80 text-[11px] font-black uppercase tracking-widest truncate max-w-[200px]">
              {meta.filename}
            </span>
          </div>
          <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>
          <div className="hidden md:flex items-center gap-4">
             <div className="flex items-center bg-black/30 rounded px-2 py-1 gap-3">
               <button className="text-white/40 hover:text-white transition-colors" onClick={() => setZoom(z => Math.max(50, z - 10))}>
                 <span className="material-symbols-outlined text-sm">remove</span>
               </button>
               <span className="text-[10px] font-mono text-white/60 w-10 text-center">{zoom}%</span>
               <button className="text-white/40 hover:text-white transition-colors" onClick={() => setZoom(z => Math.min(150, z + 10))}>
                 <span className="material-symbols-outlined text-sm">add</span>
               </button>
             </div>
             <span className="text-[10px] text-white/30 font-bold">1 / 1 頁</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded hover:bg-white/5 text-white/40 transition-colors">
            <span className="material-symbols-outlined text-xl">print</span>
          </button>
          <button className="p-1.5 rounded hover:bg-white/5 text-white/40 transition-colors">
            <span className="material-symbols-outlined text-xl">download</span>
          </button>
          <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
          <button 
            className="px-4 py-1.5 text-black text-[10px] font-black rounded-sm uppercase tracking-widest hover:brightness-110 transition-all"
            style={{ backgroundColor: meta.accentColor }}
          >
            導出 PDF
          </button>
        </div>
      </div>

      <div className="flex-grow flex overflow-hidden">
        <div className="hidden lg:flex w-64 bg-[#252525] border-r border-black/30 flex-col overflow-y-auto custom-viewer-scrollbar p-6 gap-6 shrink-0 text-left">
           <div className="flex flex-col gap-2">
              <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">頁面縮圖</span>
              <div 
                className="aspect-[1/1.414] w-full bg-white/5 border-2 rounded-sm overflow-hidden p-2 cursor-pointer shadow-xl relative group"
                style={{ borderColor: meta.accentColor }}
              >
                 <div className="w-full h-full bg-white opacity-20 origin-top transform scale-95 group-hover:scale-100 transition-transform"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-[10px] font-black" style={{ color: meta.accentColor }}>1</span>
                 </div>
              </div>
           </div>
        </div>

        <div className="flex-grow overflow-auto bg-[#323639] p-12 flex justify-center custom-viewer-scrollbar">
          <div 
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
            className="transition-transform duration-200"
          >
            <div className="relative w-[794px] min-h-[1123px] bg-white shadow-[0_10px_60px_rgba(0,0,0,0.6)] flex flex-col p-[70px] lg:p-[100px] text-black text-left">
              <div className="absolute top-0 left-0 w-full h-[4px]" style={{ backgroundColor: meta.accentColor }}></div>
              
              <header className="flex justify-between items-start mb-14 border-b border-black/10 pb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-black rounded flex items-center justify-center" style={{ color: meta.accentColor }}>
                    <span className="material-symbols-outlined text-xl font-black">pets</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black text-black uppercase tracking-widest">CatDogDAO Archive</span>
                    <span className="text-[8px] text-black/40">Verified Publication System</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[8px] font-mono text-black/20 tracking-tighter uppercase">ID: {meta.docId}</span>
                </div>
              </header>

              <div className="flex-grow">
                <article 
                  className="pdf-article-body"
                  data-accent-color={meta.accentColor}
                  dangerouslySetInnerHTML={{ __html: content }}
                />
              </div>

              <footer className="mt-16 pt-6 border-t border-black/10 flex justify-between items-end">
                <div className="flex flex-col gap-1">
                  <span className="text-[7px] font-black text-black/30 uppercase tracking-[0.4em]">Restricted Digital Copy</span>
                  <span className="text-[8px] text-black/60 font-serif italic tracking-tight">{meta.footer}</span>
                </div>
                <span className="text-[10px] font-black text-black/30 uppercase tracking-widest">P. 01</span>
              </footer>
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .custom-viewer-scrollbar::-webkit-scrollbar { width: 10px; height: 10px; }
        .custom-viewer-scrollbar::-webkit-scrollbar-track { background: #323639; }
        .custom-viewer-scrollbar::-webkit-scrollbar-thumb { background: #555; border: 2px solid #323639; border-radius: 10px; }
        .custom-viewer-scrollbar::-webkit-scrollbar-thumb:hover { background: #777; }

        .pdf-article-body {
          column-count: 1;
          text-align: justify;
          text-justify: inter-word;
          hyphens: auto;
          color: #1a1a1a !important;
          max-width: 100%;
        }

        .pdf-article-body h1 {
          font-size: 42px;
          font-weight: 900;
          line-height: 1.2;
          margin-bottom: 50px;
          color: #000 !important;
          letter-spacing: -0.05em;
          font-style: italic;
          text-align: left;
        }

        .pdf-article-body p {
          font-family: serif;
          font-size: 17px;
          line-height: 2;
          margin-bottom: 2em;
          color: #222 !important;
        }

        .pdf-article-body strong {
          color: #000 !important;
          font-weight: 900;
        }

        .pdf-article-body p:first-of-type::first-letter {
          float: left;
          font-size: 82px;
          line-height: 0.7;
          font-weight: 900;
          color: ${meta.accentColor} !important;
          margin-right: 18px;
          margin-top: 10px;
          font-family: serif;
        }
      `}</style>
    </section>
  );
};

export default BookPage;
