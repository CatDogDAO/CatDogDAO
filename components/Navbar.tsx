
import React from 'react';
import { PageType } from '../App';

interface NavbarProps {
  onNavigate: (page: PageType) => void;
  activePage: PageType;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activePage }) => {
  const handleHomeNavigation = (sectionId: string) => {
    if (activePage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 glass-nav px-6 lg:px-40 py-4">
      <div className="flex items-center justify-between max-w-[1200px] mx-auto">
        {/* Logo Section */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => {
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-background-dark shadow-[0_0_15px_rgba(242,127,13,0.3)] group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-3xl font-bold">pets</span>
          </div>
          <div className="flex flex-col text-left">
            <h2 className="text-xl font-bold leading-none tracking-tight">
              CatDog<span className="text-primary">DAO</span>
            </h2>
            <span className="text-[9px] uppercase tracking-[0.2em] opacity-60">Identity v2.0</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          <button 
            onClick={() => handleHomeNavigation('about')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'home' ? 'text-white' : 'text-white/40'}`}
          >
            關於我們
          </button>
          <button 
            onClick={() => onNavigate('studio')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'studio' ? 'text-primary' : 'text-white/40'}`}
          >
            設計站
          </button>
          <button 
            onClick={() => onNavigate('forum')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'forum' ? 'text-primary' : 'text-white/40'}`}
          >
            數位論壇
          </button>
          <button 
            onClick={() => onNavigate('traffic-hub')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'traffic-hub' ? 'text-secondary' : 'text-white/40'}`}
          >
            互助流量
          </button>
          <button 
            onClick={() => onNavigate('member-list')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'member-list' ? 'text-primary' : 'text-white/40'}`}
          >
            會員集結
          </button>
          <button 
            onClick={() => onNavigate('youtube')}
            className={`text-sm font-bold transition-colors hover:text-primary ${activePage === 'youtube' ? 'text-secondary' : 'text-white/40'}`}
          >
            影音專區
          </button>
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onNavigate('book')}
            className={`group relative flex items-center justify-center px-6 py-2.5 bg-white/5 border border-white/10 text-white text-sm font-bold rounded-lg hover:bg-white/10 transition-all ${activePage === 'book' ? 'border-primary text-primary' : ''}`}
          >
            <span className="material-symbols-outlined text-sm mr-2">menu_book</span>
            <span className="hidden lg:inline">核心協議書</span>
            <span className="lg:hidden">協議</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
