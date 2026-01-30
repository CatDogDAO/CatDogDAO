
import React from 'react';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick }) => {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 pt-20 pb-10 px-6 lg:px-40">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-4 gap-16">
        <div className="col-span-2">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-background-dark">
              <span className="material-symbols-outlined text-2xl font-black">pets</span>
            </div>
            <h2 className="text-2xl font-black">CatDogDAO</h2>
          </div>
          <p className="text-slate-500 max-w-sm mb-10 leading-relaxed text-lg italic">
            致力於透過 Web3 與 AI 技術，重新定義外送產業的價值分配，讓每位努力的夥伴都能在數位世界中閃耀。
          </p>
          <div className="flex gap-4">
            {['social_leaderboard', 'alternate_email', 'movie', 'chat_bubble'].map((icon, i) => (
              <a 
                key={i} 
                href="#" 
                className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all group"
              >
                <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">{icon}</span>
              </a>
            ))}
          </div>
        </div>

        <div>
          <h5 className="font-black text-white text-lg mb-8 uppercase tracking-widest italic">快速連結</h5>
          <ul className="space-y-5 text-slate-500 font-medium">
            <li><a href="#about" className="hover:text-primary transition-colors">關於我們</a></li>
            <li><button onClick={onAdminClick} className="hover:text-primary transition-colors">管理員後台</button></li>
            <li><a href="#" className="hover:text-primary transition-colors">DAO 治理</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">隱私條款</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-black text-white text-lg mb-8 uppercase tracking-widest italic">聯絡我們</h5>
          <ul className="space-y-5 text-slate-500 font-medium">
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-sm text-primary">mail</span> 
              contact@catdogdao.io
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-sm text-primary">location_on</span> 
              Taipei, Taiwan
            </li>
            <li className="mt-6">
              <button className="px-6 py-2 border border-primary/40 text-primary font-black rounded-lg hover:bg-primary hover:text-background-dark transition-all text-sm">
                加入 LINE 社群
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm text-slate-600 font-medium">
          © 2024 CatDogDAO Ecosystem. All rights reserved.
        </p>
        <div className="flex gap-8 text-sm text-slate-600 font-medium">
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
