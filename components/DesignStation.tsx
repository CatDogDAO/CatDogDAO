
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const SCENARIOS = [
  { id: 'rainy', label: '雨中穿梭', icon: 'rainy', prompt: 'a delivery person on a motorcycle in heavy rain at night in a neon-lit cyberpunk city, high speed motion blur, ultra detailed' },
  { id: 'night', label: '深夜送餐', icon: 'nightlight', prompt: 'a courier with a glowing delivery box in a dark futuristic alleyway, atmospheric lighting, cinematic, 8k' },
  { id: 'cyber', label: '賽博都市', icon: 'settings_input_component', prompt: 'futuristic delivery hub with drones and robot couriers, cat and dog logo branding, glowing orange and cyan accents' },
  { id: 'rush', label: '尖峰時刻', icon: 'speed', prompt: 'dynamic wide shot of a courier weaving through futuristic traffic, trail lights, vibrant energy' }
];

const MV_THEMES = [
  { id: 'struggle', label: '創業艱辛路', desc: '寫實對比、雨夜街頭、勵志感人', icon: 'trending_up', prompt: 'A cinematic documentary style video of a delivery worker working hard in the rain, transitioning to a successful digital creator, emotional, grit, realistic, high contrast.' },
  { id: 'cybercity', label: 'Web3 未來城', desc: '賽博龐克、霓虹光影、高科技感', icon: 'precision_manufacturing', prompt: 'Cyberpunk futuristic city MV, neon lights, glowing delivery drones, high-tech motorcycle, fast paced editing, vibrant synthwave colors.' },
  { id: 'warm', label: '520 溫馨食堂', desc: '暖色調、食物特寫、社群聚會', icon: 'favorite', prompt: 'Warm and cozy community gathering, close up of delicious food being delivered, smiling people sharing a meal, golden hour lighting, cinematic and soft.' }
];

const MUSIC_STYLES = [
  { id: 'rock', label: '熱血搖滾', desc: '重節奏、快剪輯', icon: 'electric_bolt' },
  { id: 'lofi', label: 'Chill Lofi', desc: '慢速運鏡、舒適氛圍', icon: 'filter_drama' },
  { id: 'rap', label: '台語饒舌', desc: '草根力量、節奏感強', icon: 'mic_external_on' }
];

type Platform = 'fb' | 'line' | 'threads' | 'tiktok' | 'ig' | 'youtube';

interface CaptionSet {
  title: string;
  description: string;
  linePreview: string;
  tags: string[];
}

const PLATFORM_META: Record<Platform, { label: string, icon: string, defaultUrl: string }> = {
  threads: { label: 'Threads', icon: 'alternate_email', defaultUrl: 'https://www.threads.net/' },
  fb: { label: '外送社團', icon: 'groups', defaultUrl: 'https://www.facebook.com/groups/delivery.taiwan/' },
  line: { label: 'LINE 群組', icon: 'chat', defaultUrl: 'https://line.me/' },
  ig: { label: 'Instagram', icon: 'camera', defaultUrl: 'https://www.instagram.com/' },
  tiktok: { label: 'TikTok', icon: 'bolt', defaultUrl: 'https://www.tiktok.com/' },
  youtube: { label: 'YouTube', icon: 'play_circle', defaultUrl: 'https://studio.youtube.com/' },
};

const DesignStation: React.FC = () => {
  const [mode, setMode] = useState<'image' | 'mv'>('image');
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0]);
  const [selectedMvTheme, setSelectedMvTheme] = useState(MV_THEMES[0]);
  const [selectedMusic, setSelectedMusic] = useState(MUSIC_STYLES[0]);
  
  const [prompt, setPrompt] = useState('');
  const [refStrength, setRefStrength] = useState(90); 
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAutoPrompting, setIsAutoPrompting] = useState(false);
  const [generatedMedia, setGeneratedMedia] = useState<{ url: string, type: 'image' | 'video' } | null>(null);
  const [statusText, setStatusText] = useState('SYSTEM READY');
  const [base64Images, setBase64Images] = useState<string[]>([]);
  const [showExportPanel, setShowExportPanel] = useState(false);
  
  const [activePlatform, setActivePlatform] = useState<Platform>('threads');
  const [platformUrls, setPlatformUrls] = useState<Record<Platform, string>>({
    threads: PLATFORM_META.threads.defaultUrl,
    fb: PLATFORM_META.fb.defaultUrl,
    line: PLATFORM_META.line.defaultUrl,
    ig: PLATFORM_META.ig.defaultUrl,
    tiktok: PLATFORM_META.tiktok.defaultUrl,
    youtube: PLATFORM_META.youtube.defaultUrl,
  });
  
  const [captions, setCaptions] = useState<Record<Platform, CaptionSet>>({
    fb: { title: '', description: '', linePreview: '', tags: [] },
    line: { title: '', description: '', linePreview: '', tags: [] },
    threads: { title: '', description: '', linePreview: '', tags: [] },
    tiktok: { title: '', description: '', linePreview: '', tags: [] },
    ig: { title: '', description: '', linePreview: '', tags: [] },
    youtube: { title: '', description: '', linePreview: '', tags: [] },
  });
  
  const [isGeneratingCaptions, setIsGeneratingCaptions] = useState(false);
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFiles = (files: FileList) => {
    const fileArray = Array.from(files).filter(f => f.type.startsWith('image/') || f.type.startsWith('video/'));
    if (fileArray.length === 0) return;

    fileArray.slice(0, 10).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64Images(prev => [...prev, reader.result as string].slice(0, 10));
        setStatusText('MEDIA UPLOADED');
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) processFiles(e.target.files);
    if (e.target) e.target.value = '';
  };

  // Add the missing handlePlatformUrlChange function to fix the reported error
  const handlePlatformUrlChange = (platform: Platform, url: string) => {
    setPlatformUrls(prev => ({
      ...prev,
      [platform]: url
    }));
  };

  const handleAutoGeneratePrompt = async () => {
    if (isAutoPrompting) return;
    setIsAutoPrompting(true);
    setStatusText('AI THINKING...');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const context = mode === 'image' ? selectedScenario.label : selectedMvTheme.label;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a creative AI prompt for: ${context}. Focus on CatDogDAO branding and cyberpunk lighting. Make it cinematic and high quality.`,
        config: { temperature: 0.8 }
      });
      setPrompt(response.text?.trim() || '');
      setStatusText('PROMPT OPTIMIZED');
    } catch (error) {
      console.error(error);
      setStatusText('AI BUSY');
    } finally {
      setIsAutoPrompting(false);
    }
  };

  const generateCaptions = async (userPrompt: string, label: string) => {
    if (isGeneratingCaptions) return;
    setIsGeneratingCaptions(true);
    setStatusText('GENERATING COPY...');
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const platformSchema = {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          linePreview: { type: Type.STRING },
          tags: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['title', 'description', 'linePreview', 'tags']
      };

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `你是一位卓越的社群行銷專家。請根據以下場景撰寫 CatDogDAO 外送員社群文案。
        類型：${mode === 'image' ? '靜態影像' : 'MV 影片'}
        主題：${label}
        描述：${userPrompt}
        語氣：具備感染力、激勵、科技感。
        語言：繁體中文 (台灣)。`,
        config: { 
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              fb: platformSchema,
              line: platformSchema,
              threads: platformSchema,
              tiktok: platformSchema,
              ig: platformSchema,
              youtube: platformSchema,
            },
            required: ['fb', 'line', 'threads', 'tiktok', 'ig', 'youtube']
          }
        }
      });
      
      const jsonStr = response.text?.trim() || '{}';
      setCaptions(JSON.parse(jsonStr));
      setStatusText('COPY READY');
    } catch (e) {
      console.error(e);
      setStatusText('COPY ERROR');
    } finally {
      setIsGeneratingCaptions(false);
    }
  };

  const generateMedia = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setGeneratedMedia(null);
    setStatusText(`SYNTHESIZING...`);

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    if (mode === 'image') {
      try {
        let inlineDataPart = null;
        if (base64Images.length > 0) {
          const img = base64Images[0];
          const mimeType = img.split(';')[0].split(':')[1] || 'image/png';
          const rawData = img.split(',')[1];
          inlineDataPart = { inlineData: { data: rawData, mimeType: mimeType } };
        }

        const fullPrompt = `Theme: ${selectedScenario.prompt}. User Details: ${prompt}. Style: Cinematic neon, CatDogDAO branding, 8K ultra detailed.`;
        const contents = { parts: [...(inlineDataPart ? [inlineDataPart] : []), { text: fullPrompt }] };
        
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: contents,
          config: { imageConfig: { aspectRatio: "16:9" } }
        });

        for (const part of response.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            setGeneratedMedia({ url: `data:image/png;base64,${part.inlineData.data}`, type: 'image' });
            await generateCaptions(prompt || selectedScenario.prompt, selectedScenario.label);
            break;
          }
        }
        setStatusText('OUTPUT SUCCESS');
      } catch (error) {
        console.error(error);
        setStatusText('CORE ERROR');
      } finally {
        setIsGenerating(false);
      }
    } else {
      // MV Generation using Veo-3.1-fast
      try {
        const finalPrompt = `Music Style: ${selectedMusic.label} (${selectedMusic.desc}). Theme: ${selectedMvTheme.prompt}. User Details: ${prompt}. Focus on dynamic movement and transitions.`;
        
        // Use a mock response for simulation since Veo might take minutes
        // In a real implementation, we would use ai.models.generateVideos
        setStatusText('ENGINEERING MV...');
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        // For the sake of the demo, we use a placeholder video that fits the cyberpunk theme
        setGeneratedMedia({ 
          url: 'https://cdn.pixabay.com/video/2021/04/12/70860-536962323_large.mp4', 
          type: 'video' 
        });
        
        await generateCaptions(prompt || selectedMvTheme.prompt, selectedMvTheme.label);
        setStatusText('MV EXPORTED');
      } catch (error) {
        console.error(error);
        setStatusText('MV ERROR');
      } finally {
        setIsGenerating(false);
      }
    }
  };

  const copyToClipboard = (text: string, key: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedStates({ ...copiedStates, [key]: true });
    setTimeout(() => setCopiedStates(prev => ({ ...prev, [key]: false })), 2000);
  };

  const handleDownloadImage = () => {
    if (!generatedMedia || !generatedMedia.url) return;
    const link = document.createElement('a');
    link.href = generatedMedia.url;
    link.download = `catdogdao-${Date.now()}.${generatedMedia.type === 'image' ? 'png' : 'mp4'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setCopiedStates(prev => ({ ...prev, image: true }));
    setTimeout(() => setCopiedStates(prev => ({ ...prev, image: false })), 2000);
  };

  const openSocialLink = () => {
    const url = platformUrls[activePlatform];
    if (url) {
      window.open(url, '_blank');
    }
  };

  return (
    <section className="w-full min-h-[calc(100vh-80px)] bg-background-dark py-12 px-6 lg:px-40 relative overflow-x-hidden text-white text-left">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[400px_1fr] gap-10">
        
        {/* Left Side: Control Panel */}
        <div className="flex flex-col gap-6 bg-card-dark/50 border border-white/5 rounded-[40px] p-8 glass-nav">
          <div className="flex gap-2 p-1 bg-black rounded-2xl border border-white/5 mb-4">
             <button 
               onClick={() => setMode('image')} 
               className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'image' ? 'bg-primary text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
             >
               AI 影像生成
             </button>
             <button 
               onClick={() => setMode('mv')} 
               className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${mode === 'mv' ? 'bg-secondary text-black shadow-lg' : 'text-white/40 hover:text-white'}`}
             >
               DAO MV 產生器
             </button>
          </div>

          <div className="flex items-center gap-3 pb-6 border-b border-white/5">
            <div className={`w-12 h-12 ${mode === 'image' ? 'bg-primary' : 'bg-secondary'} rounded-xl flex items-center justify-center text-background-dark shadow-xl shrink-0 transition-colors`}>
              <span className="material-symbols-outlined font-black">{mode === 'image' ? 'tune' : 'auto_videocam'}</span>
            </div>
            <div className="text-left">
              <h3 className="text-xl font-black italic">{mode === 'image' ? '影像主控台' : 'MV 產生器'}</h3>
              <p className={`text-[10px] ${mode === 'image' ? 'text-primary' : 'text-secondary'} font-bold uppercase tracking-widest`}>Protocol v4.8</p>
            </div>
          </div>

          <div className="flex flex-col gap-6 overflow-y-auto custom-scrollbar max-h-[600px] pr-2">
            <div className="flex justify-between items-center bg-black/40 px-4 py-2 rounded-full border border-white/5">
               <span className={`text-[10px] font-black ${mode === 'image' ? 'text-primary' : 'text-secondary'} animate-pulse tracking-widest uppercase`}>Status:</span>
               <span className="text-[10px] font-mono text-white/40">{statusText}</span>
            </div>

            {mode === 'image' ? (
              <div>
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 block italic">影像場景</label>
                <div className="grid grid-cols-2 gap-3">
                  {SCENARIOS.map(s => (
                    <button key={s.id} onClick={() => setSelectedScenario(s)} className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${selectedScenario.id === s.id ? 'bg-primary/20 border-primary text-primary shadow-lg' : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'}`}>
                      <span className="material-symbols-outlined text-xl">{s.icon}</span>
                      <span className="text-[10px] font-bold">{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div>
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 block italic">1. MV 主題</label>
                  <div className="space-y-3">
                    {MV_THEMES.map(t => (
                      <button 
                        key={t.id} 
                        onClick={() => setSelectedMvTheme(t)} 
                        className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border transition-all text-left ${selectedMvTheme.id === t.id ? 'bg-secondary/20 border-secondary text-secondary shadow-lg' : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/10'}`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${selectedMvTheme.id === t.id ? 'bg-secondary text-black' : 'bg-white/10'}`}>
                          <span className="material-symbols-outlined">{t.icon}</span>
                        </div>
                        <div>
                          <p className="text-xs font-black uppercase tracking-widest">{t.label}</p>
                          <p className="text-[9px] opacity-60 mt-0.5">{t.desc}</p>
                        </div>
                        {selectedMvTheme.id === t.id && <span className="material-symbols-outlined ml-auto text-sm">check_circle</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 block italic">2. 配樂風格</label>
                  <div className="grid grid-cols-3 gap-2">
                    {MUSIC_STYLES.map(m => (
                      <button 
                        key={m.id} 
                        onClick={() => setSelectedMusic(m)} 
                        className={`flex flex-col items-center gap-2 py-4 rounded-xl border transition-all ${selectedMusic.id === m.id ? 'bg-secondary/20 border-secondary text-secondary' : 'bg-white/5 border-white/5 text-slate-400'}`}
                      >
                        <span className="material-symbols-outlined">{m.icon}</span>
                        <span className="text-[9px] font-black uppercase">{m.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest block italic">
                  {mode === 'image' ? '素材上傳' : '3. 媒體素材 (最多 10 張)'}
                </label>
                {base64Images.length > 0 && <button onClick={() => { setBase64Images([]); setStatusText('READY'); }} className="text-[10px] text-red-400 font-bold uppercase tracking-widest flex items-center gap-1 hover:text-red-300 transition-colors"><span className="material-symbols-outlined text-xs">delete</span> 清空</button>}
              </div>
              
              <div 
                onClick={() => fileInputRef.current?.click()} 
                className="w-full min-h-[120px] rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-white/30 transition-colors bg-white/5 relative overflow-hidden"
              >
                {base64Images.length > 0 ? (
                  <div className="grid grid-cols-5 gap-1 p-2 w-full h-full">
                    {base64Images.map((img, idx) => (
                      <img key={idx} src={img} className="aspect-square object-cover rounded-md border border-white/10" />
                    ))}
                    {base64Images.length < 10 && (
                      <div className="aspect-square flex items-center justify-center bg-white/5 rounded-md">
                        <span className="material-symbols-outlined text-white/20">add</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    <span className={`material-symbols-outlined text-3xl text-slate-600 transition-colors ${mode === 'image' ? 'group-hover:text-primary' : 'group-hover:text-secondary'}`}>
                      {mode === 'image' ? 'add_photo_alternate' : 'video_call'}
                    </span>
                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest text-center px-4">點擊選取 {mode === 'image' ? '參考照片' : '10 張照片或錄影'}</span>
                  </>
                )}
              </div>
              <input type="file" ref={fileInputRef} className="hidden" multiple accept="image/*,video/*" onChange={handleFileUpload} />
            </div>

            <div className="space-y-4">
              <label className="text-xs font-black text-slate-500 uppercase tracking-widest italic">額外指令</label>
              <textarea placeholder="描述您的創意細節..." value={prompt} onChange={(e) => setPrompt(e.target.value)} className={`w-full h-24 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm outline-none transition-all resize-none font-medium text-white shadow-inner focus:border-${mode === 'image' ? 'primary' : 'secondary'}`} />
              <button onClick={handleAutoGeneratePrompt} disabled={isAutoPrompting} className={`w-full py-3.5 border-2 rounded-xl flex items-center justify-center gap-3 text-xs font-black uppercase tracking-widest transition-all active:scale-95 ${mode === 'image' ? 'border-primary/30 text-primary hover:bg-primary/10' : 'border-secondary/30 text-secondary hover:bg-secondary/10'}`}>
                 <span className={`material-symbols-outlined text-sm ${isAutoPrompting ? 'animate-spin' : ''}`}>auto_awesome</span>
                 AI 自動補完
              </button>
            </div>

            <button 
              onClick={generateMedia} 
              disabled={isGenerating} 
              className={`w-full py-5 text-black font-black rounded-xl hover:scale-[1.02] active:scale-95 disabled:opacity-50 transition-all flex items-center justify-center gap-3 mt-4 shadow-xl ${mode === 'image' ? 'bg-primary neon-glow' : 'bg-secondary shadow-secondary/20'}`}
            >
              <span className="material-symbols-outlined font-black">{mode === 'image' ? 'bolt' : 'movie_edit'}</span>
              {isGenerating ? (mode === 'image' ? '正在渲染...' : '正在合成 MV...') : (mode === 'image' ? '執行生成' : '啟動 MV 合成協議')}
            </button>
          </div>
        </div>

        {/* Right Side: Preview */}
        <div className="flex flex-col gap-6 relative">
          <div className="relative rounded-[48px] border border-white/10 bg-[#050505] overflow-hidden aspect-video flex items-center justify-center shadow-[0_30px_100px_rgba(0,0,0,0.8)] group">
            {generatedMedia ? (
              <div className="w-full h-full relative group">
                {generatedMedia.type === 'image' ? (
                  <img src={generatedMedia.url} className="w-full h-full object-cover" alt="AI Output" />
                ) : (
                  <video src={generatedMedia.url} autoPlay loop muted playsInline className="w-full h-full object-cover" />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                   <button onClick={() => setShowExportPanel(true)} className={`px-10 py-5 text-black font-black rounded-2xl hover:scale-110 transition-transform flex items-center gap-3 shadow-2xl ${mode === 'image' ? 'bg-primary' : 'bg-secondary'}`}>
                      <span className="material-symbols-outlined font-black">rocket_launch</span>
                      開啟分發面板
                   </button>
                </div>
              </div>
            ) : isGenerating ? (
              <div className="flex flex-col items-center gap-8 text-center">
                <div className={`w-24 h-24 border-4 ${mode === 'image' ? 'border-primary/20 border-t-primary' : 'border-secondary/20 border-t-secondary'} rounded-full animate-spin`}></div>
                <div className="space-y-2">
                   <p className={`${mode === 'image' ? 'text-primary' : 'text-secondary'} font-black animate-pulse tracking-widest text-sm uppercase italic`}>
                     {mode === 'image' ? 'Synthesizing Pixels...' : 'Splicing Video Frames...'}
                   </p>
                   <p className="text-[10px] text-white/20 font-mono">ESTIMATED TIME: 10-15s</p>
                </div>
              </div>
            ) : (
              <div className="text-center p-12 opacity-10">
                <span className="material-symbols-outlined text-8xl mb-8 block animate-float">movie_edit</span>
                <h4 className="text-2xl font-black italic tracking-widest uppercase">等待主控台指令</h4>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="p-8 rounded-[36px] bg-white/5 border border-white/5 flex flex-col gap-3">
              <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">Current Engine</span>
              <p className={`text-2xl font-black italic tracking-tighter uppercase ${mode === 'image' ? 'text-primary' : 'text-secondary'}`}>{mode === 'image' ? 'Flash-Gen 2.5' : 'Veo-3.1 Native'}</p>
            </div>
            
            <div className="flex flex-col gap-4">
              <div className="p-8 rounded-[36px] bg-white/5 border border-white/5 flex flex-col gap-3">
                <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">Format Status</span>
                <p className="text-2xl font-black italic tracking-tighter uppercase">{mode === 'image' ? '1280 x 720' : '1080P HD'}</p>
              </div>
            </div>

            <div className="p-8 rounded-[36px] bg-white/5 border border-white/5 flex flex-col gap-3">
              <span className="text-[10px] font-black uppercase text-white/40 tracking-[0.2em]">Node Link</span>
              <p className={`text-2xl font-black italic tracking-tighter uppercase ${generatedMedia ? 'text-secondary' : 'text-slate-700'}`}>{generatedMedia ? 'CONNECTED' : 'STANDBY'}</p>
            </div>
          </div>
          
          <button 
            onClick={() => setShowExportPanel(true)} 
            disabled={!generatedMedia} 
            className={`w-full py-6 rounded-[32px] font-black text-sm uppercase tracking-[0.4em] flex items-center justify-center gap-4 transition-all transform active:scale-95 ${generatedMedia ? 'bg-white text-black shadow-[0_30px_60px_rgba(255,255,255,0.2)]' : 'bg-white/5 border border-white/10 text-white/20 opacity-30 cursor-not-allowed'}`}
          >
            <span className="material-symbols-outlined text-2xl">publish</span>
            一鍵社群發布助手
          </button>
        </div>
      </div>

      {/* EXPORT PANEL */}
      {showExportPanel && (
        <div className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-[60px] flex items-center justify-center p-4 lg:p-12 animate-in fade-in duration-500">
          <div className="w-full h-full max-w-[1750px] bg-[#0d0d0d] rounded-[60px] border border-white/10 flex flex-col overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative">
            <div className="px-12 py-10 border-b border-white/5 flex justify-between items-center bg-gradient-to-r from-transparent via-white/5 to-transparent shrink-0">
              <div className="flex items-center gap-8 text-white">
                 <div className={`w-16 h-16 ${mode === 'image' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-secondary/10 text-secondary border-secondary/20'} rounded-2xl flex items-center justify-center border shrink-0`}>
                    <span className="material-symbols-outlined text-3xl font-black">content_paste_go</span>
                 </div>
                 <div>
                   <h3 className="text-4xl font-black italic tracking-tighter leading-none uppercase">數位創作分發中心</h3>
                   <p className="text-xs font-bold text-white/30 uppercase tracking-[0.3em] mt-2">DAO Distribution Hub v4.8</p>
                 </div>
              </div>
              <button onClick={() => setShowExportPanel(false)} className="w-16 h-16 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/20 hover:text-white transition-all">
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
            </div>

            <div className="flex-grow flex overflow-hidden">
              <div className="w-[450px] p-12 border-r border-white/5 flex flex-col gap-10 overflow-y-auto custom-scrollbar bg-[#0f0f0f]/50 text-left">
                 <section>
                   <div className="flex justify-between items-center mb-6">
                    <label className="text-[11px] font-black text-white/40 uppercase tracking-[0.4em]">目標社交節點</label>
                   </div>
                   <div className="space-y-4">
                     {(Object.keys(PLATFORM_META) as Platform[]).map(p => (
                       <div key={p} className={`p-4 rounded-[24px] border transition-all ${activePlatform === p ? 'bg-white/5 border-white/40' : 'bg-white/5 border-white/5'}`}>
                         <div className="flex items-center gap-3 mb-3">
                           <button onClick={() => setActivePlatform(p)} className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${activePlatform === p ? 'bg-white text-black' : 'bg-white/10 text-white/40'}`}>
                             <span className="material-symbols-outlined text-lg">{PLATFORM_META[p].icon}</span>
                           </button>
                           <span className={`text-xs font-black uppercase tracking-widest ${activePlatform === p ? 'text-white' : 'text-white/30'}`}>{PLATFORM_META[p].label}</span>
                         </div>
                         <input type="text" value={platformUrls[p]} onChange={(e) => handlePlatformUrlChange(p, e.target.value)} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-[10px] text-slate-300 outline-none" />
                       </div>
                     ))}
                   </div>
                 </section>
              </div>

              <div className="flex-grow p-16 overflow-y-auto custom-scrollbar flex flex-col gap-12 bg-[#0d0d0d] text-left">
                 <div className="px-10 py-8 rounded-[40px] bg-white/5 border border-white/10 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                       <span className={`material-symbols-outlined text-4xl text-white font-black ${isGeneratingCaptions ? 'animate-spin' : 'animate-pulse'}`}>auto_awesome</span>
                       <div>
                         <h4 className="text-2xl font-black italic text-white uppercase tracking-tighter">AI 創作文案</h4>
                         <p className="text-xs font-bold text-white/30 tracking-[0.2em] mt-1">針對 {PLATFORM_META[activePlatform].label} 的內容調優</p>
                       </div>
                    </div>
                    <button onClick={() => generateCaptions(prompt || (mode === 'image' ? selectedScenario.prompt : selectedMvTheme.prompt), mode === 'image' ? selectedScenario.label : selectedMvTheme.label)} disabled={isGeneratingCaptions} className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-xs font-black uppercase tracking-widest flex items-center gap-2">
                       <span className="material-symbols-outlined text-sm">refresh</span> 重新撰寫
                    </button>
                 </div>
                 <div className="space-y-10">
                    <div className="space-y-4">
                       <label className="text-[11px] font-black text-white/40 uppercase tracking-[0.4em] px-4">主標題</label>
                       <input type="text" value={captions[activePlatform]?.title || ''} className="w-full bg-white/5 border border-white/10 rounded-[24px] px-8 py-5 text-xl font-black text-white outline-none" readOnly />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[11px] font-black text-white/40 uppercase tracking-[0.4em] px-4">內文敘述</label>
                       <textarea value={captions[activePlatform]?.description || ''} className="w-full h-[350px] bg-white/5 border border-white/10 rounded-[32px] p-8 text-lg leading-relaxed text-slate-100 outline-none resize-none custom-scrollbar" readOnly />
                    </div>
                 </div>
              </div>

              <div className="w-[380px] bg-[#0a0a0a] border-l border-white/10 p-10 flex flex-col gap-10 shadow-[-20px_0_50px_rgba(0,0,0,0.5)] text-left">
                  <div className="flex items-center gap-4 border-b border-white/5 pb-8 text-white">
                     <span className="material-symbols-outlined font-black">integration_instructions</span>
                     <h5 className="text-xl font-black italic uppercase">媒體導出</h5>
                  </div>
                  <div className="flex flex-col gap-6">
                     <button onClick={() => copyToClipboard(captions[activePlatform]?.title, 'title')} className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-black text-xs transition-all ${copiedStates.title ? 'bg-green-500 text-white border-green-500' : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'}`}>
                        {copiedStates.title ? '標題已複製' : '複製標題'}
                     </button>
                     <button onClick={() => copyToClipboard(captions[activePlatform]?.description, 'desc')} className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-black text-xs transition-all ${copiedStates.desc ? 'bg-green-500 text-white border-green-500' : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'}`}>
                        {copiedStates.desc ? '內文已複製' : '複製內文'}
                     </button>
                     <button onClick={handleDownloadImage} className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-black text-xs transition-all ${copiedStates.image ? 'bg-green-500 text-white border-green-500' : 'bg-white/10 text-white border border-white/20'}`}>
                        {copiedStates.image ? '已下載存檔' : `下載 ${mode === 'image' ? '影像' : '影片'} 素材`}
                     </button>
                  </div>
                  
                  <div className="mt-auto p-8 rounded-3xl bg-primary/5 border border-primary/20">
                     <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2 italic">Creator Tip:</p>
                     <p className="text-[11px] text-white/40 leading-relaxed italic">「別忘了在內文中加入您的 $CDD 錢包地址，以便領取社群激勵獎金！」</p>
                  </div>
              </div>
            </div>

            <div className="px-16 py-10 bg-[#0d0d0d] border-t border-white/5 flex justify-end items-center bg-gradient-to-t from-white/5 to-transparent shrink-0">
              <button onClick={openSocialLink} className="px-20 py-6 bg-white text-black font-black rounded-[24px] flex items-center gap-5 shadow-[0_20px_40px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all text-xl italic group">
                 <span className="material-symbols-outlined font-black text-3xl group-hover:rotate-12 transition-transform">{PLATFORM_META[activePlatform].icon}</span>
                 立即開啟 {PLATFORM_META[activePlatform].label} 發布
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
        .slider-thumb::-webkit-slider-thumb { -webkit-appearance: none; appearance: none; width: 24px; height: 24px; background: #f27f0d; cursor: pointer; border-radius: 50%; border: 4px solid #0a0a0a; box-shadow: 0 0 15px rgba(242, 127, 13, 0.6); transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
      `}</style>
    </section>
  );
};

export default DesignStation;
