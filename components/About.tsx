
import React from 'react';

const About: React.FC = () => {
  const features = [
    {
      icon: "psychology",
      title: "科技賦能",
      desc: "利用尖端 AI 技術簡化創作流程，讓任何背景的夥伴都能輕鬆產出高水準數位藝術。",
      color: "text-primary",
      bgColor: "bg-primary/10"
    },
    {
      icon: "groups",
      title: "社群驅動",
      desc: "連結在地外送夥伴社群，打破孤島感。透過 DAO 治理，共同決定生態系的發展方向。",
      color: "text-secondary",
      bgColor: "bg-secondary/10"
    },
    {
      icon: "currency_bitcoin",
      title: "價值創造",
      desc: "將日常外送的時間與經歷轉化為數位資產，透過鏈上獎勵實現真正的經濟收益。",
      color: "text-orange-400",
      bgColor: "bg-orange-400/10"
    }
  ];

  return (
    <section className="w-full bg-[#0d0d0d] py-32 px-6 lg:px-40" id="about">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col gap-6 mb-20 text-center lg:text-left">
          <h2 className="text-primary font-black tracking-[0.4em] uppercase text-sm">About CatDogDAO</h2>
          <h3 className="text-5xl lg:text-6xl font-black tracking-tighter leading-tight">賦能外送夥伴，連結社群力量</h3>
          <p className="text-slate-400 text-xl max-w-2xl leading-relaxed">
            結合科技、藝術與 Web3 獎勵，開啟外送員的數位創作新紀元。我們不只是外送，我們是在街道上移動的創作者。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-10 rounded-3xl bg-background-dark border border-white/5 flex flex-col gap-6 hover:border-primary/40 transition-all duration-300 hover:-translate-y-2">
              <div className={`w-14 h-14 rounded-2xl ${f.bgColor} flex items-center justify-center ${f.color} group-hover:scale-110 transition-transform`}>
                <span className="material-symbols-outlined text-3xl font-bold">{f.icon}</span>
              </div>
              <h4 className="text-2xl font-black">{f.title}</h4>
              <p className="text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
