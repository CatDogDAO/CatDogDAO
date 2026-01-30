
import React, { useState, useEffect } from 'react';
import { db, VideoData } from '../services/db';

const YoutubePage: React.FC = () => {
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVideos = async () => {
      const vList = await db.getVideos();
      setVideos(vList);
      setLoading(false);
    };
    fetchVideos();
  }, []);

  const categories = ['all', '最新動態', '夥伴故事', '技術教學'];
  const filteredVideos = filter === 'all' ? videos : videos.filter(v => v.category === filter);

  if (loading) return (
    <div className="w-full h-screen flex items-center justify-center bg-black">
      <div className="w-12 h-12 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin"></div>
    </div>
  );

  return (
    <section className="w-full min-h-screen py-24 px-6 lg:px-40 bg-black">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div>
            <div className="px-4 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-[10px] font-black uppercase tracking-[0.3em] mb-6 inline-block">
              Media Hub
            </div>
            <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter">
              影音 <span className="text-secondary">專區</span>
            </h2>
          </div>
          
          <div className="flex gap-3">
            {categories.map(c => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-6 py-2 rounded-xl text-xs font-black uppercase transition-all border ${
                  filter === c 
                  ? 'bg-secondary text-black border-secondary shadow-[0_0_15px_rgba(45,212,191,0.3)]' 
                  : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                }`}
              >
                {c === 'all' ? '全部頻道' : c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredVideos.map((video) => (
            <div 
              key={video.id}
              className="group relative flex flex-col bg-[#111] border border-white/10 rounded-[32px] overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:border-secondary/50"
            >
              <div className="aspect-video w-full bg-black relative">
                 <iframe 
                   className="w-full h-full"
                   src={video.url} 
                   title={video.title}
                   frameBorder="0" 
                   allowFullScreen
                 ></iframe>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-black italic">{video.title}</h4>
                <div className="mt-4 flex items-center gap-2">
                   <span className="text-[10px] font-black text-secondary uppercase px-2 py-0.5 border border-secondary/30 rounded-md bg-secondary/5">{video.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {videos.length === 0 && (
          <div className="text-center py-40 opacity-20 italic">尚未發布影音內容</div>
        )}
      </div>
    </section>
  );
};

export default YoutubePage;
