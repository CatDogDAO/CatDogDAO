
import React, { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Membership from './components/Membership';
import QuoteSection from './components/QuoteSection';
import Timeline from './components/Timeline';
import Footer from './components/Footer';
import DesignStation from './components/DesignStation';
import YoutubePage from './components/YoutubePage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import BookPage from './components/BookPage';
import ForumPage from './components/ForumPage';
import TrafficHubPage from './components/TrafficHubPage';
import MemberListPage from './components/MemberListPage';
import JoinPartnerPage from './components/JoinPartnerPage';
import JoinMerchantPage from './components/JoinMerchantPage';
import JoinCustomerPage from './components/JoinCustomerPage';

export type PageType = 'home' | 'studio' | 'youtube' | 'admin-login' | 'admin-dashboard' | 'book' | 'forum' | 'traffic-hub' | 'member-list' | 'join-partner' | 'join-merchant' | 'join-customer';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [selectedBookId, setSelectedBookId] = useState('book1');
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem('catdog_admin_auth') === 'true';
    setIsAdmin(loggedIn);
  }, []);

  const handleAdminAuth = (status: boolean) => {
    setIsAdmin(status);
    if (status) {
      setActivePage('admin-dashboard');
      localStorage.setItem('catdog_admin_auth', 'true');
    } else {
      setActivePage('home');
      localStorage.removeItem('catdog_admin_auth');
    }
  };

  const navigateToBook = (id: string) => {
    setSelectedBookId(id);
    setActivePage('book');
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="min-h-screen bg-background-dark text-white selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar onNavigate={(page) => setActivePage(page)} activePage={activePage} onBookSelect={() => navigateToBook('book1')} />
      <main>
        {activePage === 'home' && (
          <>
            <Hero onStartDesign={() => setActivePage('studio')} onViewBook={navigateToBook} />
            <About />
            <Membership 
              onJoinRunner={() => setActivePage('join-partner')} 
              onJoinMerchant={() => setActivePage('join-merchant')}
              onJoinCustomer={() => setActivePage('join-customer')}
            />
            <QuoteSection />
            <Timeline />
          </>
        )}
        {activePage === 'studio' && <DesignStation />}
        {activePage === 'youtube' && <YoutubePage />}
        {activePage === 'book' && <BookPage bookId={selectedBookId} />}
        {activePage === 'forum' && <ForumPage />}
        {activePage === 'traffic-hub' && <TrafficHubPage />}
        {activePage === 'member-list' && <MemberListPage />}
        {activePage === 'join-partner' && <JoinPartnerPage onComplete={() => setActivePage('member-list')} />}
        {activePage === 'join-merchant' && <JoinMerchantPage onComplete={() => setActivePage('home')} />}
        {activePage === 'join-customer' && <JoinCustomerPage onComplete={() => setActivePage('home')} />}
        {activePage === 'admin-login' && <AdminLogin onLoginSuccess={() => handleAdminAuth(true)} />}
        {activePage === 'admin-dashboard' && (
          isAdmin ? <AdminDashboard onLogout={() => handleAdminAuth(false)} /> : <AdminLogin onLoginSuccess={() => handleAdminAuth(true)} />
        )}
      </main>
      <Footer onAdminClick={() => setActivePage('admin-login')} />
      <SpeedInsights />
    </div>
  );
};

export default App;
