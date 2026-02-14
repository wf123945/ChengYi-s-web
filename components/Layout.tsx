import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { Home, PlayCircle, Package, Instagram, Hash, Music, Eye, MessageSquareText } from 'lucide-react';
import { APP_NAME, SLOGAN } from '../constants';
import EasterEgg from './EasterEgg';

const Layout: React.FC = () => {
  const [eggTriggerCount, setEggTriggerCount] = useState(0);
  const [showEgg, setShowEgg] = useState(false);
  const location = useLocation();

  const handleSloganClick = () => {
    const newCount = eggTriggerCount + 1;
    setEggTriggerCount(newCount);
    if (newCount === 3) {
      setShowEgg(true);
      setEggTriggerCount(0);
    }
  };

  const navItems = [
    { path: '/', label: '首页', icon: Home },
    { path: '/works', label: '作品', icon: PlayCircle },
    { path: '/materials', label: '物料', icon: Package },
    { path: '/guestbook', label: '留言', icon: MessageSquareText },
  ];

  return (
    <div className="min-h-screen font-sans flex flex-col transition-colors duration-500">
      {/* Top Header - Sticky on Desktop */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex justify-between items-center">
          <div>
            <Link to="/">
              <h1 className="text-lg font-bold text-cyGreen font-hand tracking-wide hover:opacity-80 transition-opacity">
                {APP_NAME}
              </h1>
            </Link>
            <p 
              className="text-xs text-gray-400 cursor-pointer select-none active:scale-95 transition-transform"
              onClick={handleSloganClick}
            >
              {SLOGAN}
            </p>
          </div>
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-cyGreen' : 'text-gray-500 hover:text-cyGreen/70'
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 md:mb-8 animate-fade-in">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 text-xs pb-24 md:pb-8">
        <p className="mb-4">本站为粉丝自发维护，非官方平台</p>
        <div className="flex justify-center flex-wrap gap-6 items-center px-4">
          <a href="https://weibo.com/u/2060419113" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyGreen transition-colors">
            <Eye size={16} />
            <span>微博</span>
          </a>
          <a href="https://v.douyin.com/JX147I64WSc/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyGreen transition-colors">
            <Music size={16} />
            <span>抖音</span>
          </a>
          <a href="https://weibo.com/p/100808df9d09de177dc73f4da8b01ba01129fd/super_index" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyGreen transition-colors">
            <Hash size={16} />
            <span>超话</span>
          </a>
          <a href="https://www.instagram.com/_17cy_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-cyGreen transition-colors">
            <Instagram size={16} />
            <span>Instagram</span>
          </a>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe z-40">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex flex-col items-center justify-center w-full h-full"
              >
                <div className={`p-1.5 rounded-xl transition-all duration-300 ${isActive ? 'bg-cyGreen/10 text-cyGreen' : 'text-gray-400'}`}>
                  <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] mt-1 font-medium ${isActive ? 'text-cyGreen' : 'text-gray-400'}`}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Easter Egg Modal */}
      <EasterEgg isOpen={showEgg} onClose={() => setShowEgg(false)} />
    </div>
  );
};

export default Layout;