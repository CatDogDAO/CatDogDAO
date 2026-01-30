
import React, { useState, useEffect } from 'react';
import { db } from '../services/db';

interface HeroProps {
  onStartDesign: () => void;
  onViewBook: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onStartDesign, onViewBook }) => {
  const [heroMessage, setHeroMessage] = useState('系統連線中...');

  useEffect(() => {
    const fetchMsg = async () => {
      const config = await db.getHeroConfig();
      setHeroMessage(config.heroMessage);
    };
    fetchMsg();
    
    const unsubscribe = db.subscribeToHeroConfig((config) => {
      setHeroMessage(config.heroMessage);
    });
    
    return () => unsubscribe();
  }, []);

  return (
    <section className="w-full max-w-[1200px] mx-auto px-6 lg:px-40 py-16 lg:py-24 text-left">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-10">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(242,127,13,0.1)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            {heroMessage}
          </div>

          <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.05] tracking-tighter italic">
            外送員的 <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-400 to-yellow-500">
              AI 創作
            </span> 革命
          </h1>

          <p className="text-lg lg:text-xl text-slate-400 leading-relaxed max-w-[520px] font-medium">
            透過創作賺取積分，將您的日常外送轉化為獨一無二的 Web3 價值。我們賦予每一位夥伴科技的力量。
          </p>

          <div className="flex flex-col gap-4 mt-4">
            <button 
              onClick={onStartDesign}
              className="px-10 py-5 bg-primary text-background-dark font-black text-lg rounded-2xl shadow-[0_15px_30px_rgba(242,127,13,0.3)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 w-fit"
            >
              <span className="material-symbols-outlined font-black">rocket_launch</span>
              進入設計站
            </button>
            
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => onViewBook('book1')}
                className="px-6 py-4 bg-white/5 border border-primary/30 text-primary font-black text-xs rounded-xl hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">menu_book</span>
                我因你們的放棄而成功
              </button>
              <button 
                onClick={() => onViewBook('book2')}
                className="px-6 py-4 bg-white/5 border border-secondary/30 text-secondary font-black text-xs rounded-xl hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">payments</span>
                因為我們沒有錢所以我們會成功
              </button>
              <button 
                onClick={() => onViewBook('book3')}
                className="px-6 py-4 bg-white/5 border border-blue-400/30 text-blue-400 font-black text-xs rounded-xl hover:bg-white/10 active:scale-95 transition-all flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">insights</span>
                DAO 全方位戰略發展報告書
              </button>
            </div>
          </div>
        </div>

        <div className="relative group perspective-1000">
          <div className="absolute -inset-10 bg-primary/20 blur-[120px] rounded-full opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="relative rounded-[48px] border-2 border-white/10 overflow-hidden aspect-square bg-card-dark shadow-2xl transform hover:rotate-2 transition-transform duration-700">
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10"></div>
            <img 
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5ukWnHssQnMxFkk9pF-7MCUI5DSEbWXzcHE56KgBfrnNXvAuJjnJOstqiPFs5BSfGFbNII0L-b0VAip3o60oXUZ4TAKwRfbYqcMEoj8D1f2hLRSj-A540A73av52waKcyt10MFnFOidQr8v1o3-8uERnVViGx089QYE6MU5lh-C2PbTHr2zvV8sTjtmHuW_eWFcJIYs4d0LhOhjuarml3Doz3AKi6C25SRM64bV9HIvfDIhZ_jMDthwZZQFxFHhOHrROfRt08480" 
              alt="Cyber Courier Alpha-01"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
