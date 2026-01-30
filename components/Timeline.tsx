
import React from 'react';

const Timeline: React.FC = () => {
  return (
    <section className="w-full py-32 px-6 lg:px-40" id="vision">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl lg:text-6xl font-black tracking-tighter mb-6">未來願景</h2>
          <p className="text-slate-400 text-xl">從積分獎勵到 Solana 生態系的全面演進</p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-secondary via-primary to-transparent hidden lg:block transform lg:-translate-x-1/2 opacity-30"></div>

          <div className="space-y-24">
            {/* Phase 1: Left Aligned Content */}
            <div className="relative flex flex-col lg:flex-row items-start lg:items-center gap-12">
              <div className="lg:w-1/2 lg:text-right flex flex-col gap-6 order-2 lg:order-1">
                <div className="inline-flex lg:justify-end">
                  <span className="px-5 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-black border border-secondary/20 uppercase tracking-widest">
                    Phase 1: 基礎建設
                  </span>
                </div>
                <h4 className="text-3xl font-black">當前階段 (Current)</h4>
                <ul className="text-slate-400 text-lg space-y-4 font-medium">
                  <li className="flex items-center lg:justify-end gap-3">
                    點數獎勵與等級系統
                    <span className="material-symbols-outlined text-secondary font-bold">check_circle</span>
                  </li>
                  <li className="flex items-center lg:justify-end gap-3">
                    AI 媒體生成工具 Beta 版
                    <span className="material-symbols-outlined text-secondary font-bold">check_circle</span>
                  </li>
                  <li className="flex items-center lg:justify-end gap-3">
                    社群作品分享與投票
                    <span className="material-symbols-outlined text-secondary font-bold">check_circle</span>
                  </li>
                </ul>
              </div>

              {/* Center Dot */}
              <div className="absolute left-6 lg:left-1/2 w-10 h-10 rounded-full bg-secondary transform -translate-x-1/2 z-10 flex items-center justify-center text-background-dark teal-glow border-4 border-background-dark">
                <span className="material-symbols-outlined text-xl font-black">rocket</span>
              </div>

              <div className="lg:w-1/2 pl-16 lg:pl-0 order-1 lg:order-2">
                <div className="p-8 rounded-[32px] bg-card-dark border border-secondary/20 teal-glow transition-transform hover:scale-[1.02]">
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv9UE1LzjG-tgeaNvZzIs4oPzDyUQxCfjsBRyxl9N1UxXAdSSqS8-22kzLolZRJs87k8vaFgy7j6T_D_FWNeUfPVbhxrNzwQQXO2XqgkHAPNVihgU_vebMmVYaXlz53ijHcH4UamOZ6pvz_Fkk-WV6RQjYHYr_f-kk9akbvNzx_ID_bDEpqB6dNwvOig4rYCDfW37YreUw2pskC9gYVSmUz159hPzfOUIvJi2uh6x26YnbD5tbo62KCUkeGtDJ981uh1BcMi1X-jg" 
                      alt="Phase 1 Rewards" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2: Right Aligned Content */}
            <div className="relative flex flex-col lg:flex-row-reverse items-start lg:items-center gap-12">
              <div className="lg:w-1/2 flex flex-col gap-6">
                <div className="inline-flex">
                  <span className="px-5 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-black border border-primary/20 uppercase tracking-widest">
                    Phase 2: 生態擴張
                  </span>
                </div>
                <h4 className="text-3xl font-black">開發中 (Developing)</h4>
                <ul className="text-slate-400 text-lg space-y-4 font-medium">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary font-bold">bolt</span>
                    Solana $CDD 代幣發行
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary font-bold">bolt</span>
                    鏈上獎勵與 NFT 鑄造
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary font-bold">bolt</span>
                    DAO 治理與投票權
                  </li>
                </ul>
              </div>

              {/* Center Dot */}
              <div className="absolute left-6 lg:left-1/2 w-10 h-10 rounded-full bg-primary transform -translate-x-1/2 z-10 flex items-center justify-center text-background-dark neon-glow border-4 border-background-dark">
                <span className="material-symbols-outlined text-xl font-black">poker_chip</span>
              </div>

              <div className="lg:w-1/2 pr-0 lg:pr-12 pl-16 lg:pl-0">
                <div className="p-8 rounded-[32px] bg-card-dark border border-primary/20 neon-glow transition-transform hover:scale-[1.02] grayscale-[30%] hover:grayscale-0">
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                    <img 
                      className="w-full h-full object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjq2GmtXGkjyt5IO9SoMorzHRaNOEQnL8uiiSjkEiV-i-oDtzMYKAd-Y-OuMzUGDckL8TiFNfDVPELug5JE4gvNpkw0_zSmfPWvHZBIjvA-18h3W0aO-l2uABs5ursUcZsafYYwtP_kiQ9QYWN133YQ1SeEv6FES-0SE5lZHe8LN_LQcAvDIStv4pTBem_0D4IhwoqxiqRQV_xRhlRq_YFpX9634jRvY3XAXPBWrH6qv5H6UeI2JNfoHO7BqPcj1dCPs8a2cR6MIo" 
                      alt="Solana tokens" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
