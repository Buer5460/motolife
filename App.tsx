
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { DB } from './services/db';
import { User, UserRole } from './types';
import HomeView from './views/HomeView';
import MarketView from './views/MarketView';
import ForumView from './views/ForumView';
import ProductDetailView from './views/ProductDetailView';
import ProfileView from './views/ProfileView';
import LoginView from './views/LoginView';
import AdminView from './views/AdminView';
import PostProductView from './views/PostProductView';
import MessagesView from './views/MessagesView';

const Navbar: React.FC<{ user: User | null, onLogout: () => void }> = ({ user, onLogout }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-lg border-t border-sky-500/20 md:top-0 md:bottom-auto md:border-t-0 md:border-b">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="hidden md:flex items-center space-x-2">
            <div className="w-8 h-8 rounded bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <i className="fas fa-motorcycle text-white"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-sky-400">MOTOLIFE</span>
          </Link>

          <div className="flex flex-1 justify-around md:flex-none md:space-x-8">
            <NavLink to="/" icon="fa-home" label="首页" active={isActive('/')} />
            <NavLink to="/market" icon="fa-shopping-bag" label="市场" active={isActive('/market')} />
            <NavLink to="/forum" icon="fa-comments" label="社区" active={isActive('/forum')} />
            <NavLink to="/messages" icon="fa-envelope" label="消息" active={isActive('/messages')} />
            {user?.role === UserRole.ADMIN && (
              <NavLink to="/admin" icon="fa-user-shield" label="管理" active={isActive('/admin')} />
            )}
            <NavLink to="/profile" icon="fa-user" label="我的" active={isActive('/profile')} />
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-slate-400">欢迎, {user.username}</span>
                <button 
                  onClick={onLogout}
                  className="px-4 py-1.5 text-xs font-medium border border-red-500/50 text-red-400 rounded-full hover:bg-red-500/10 transition-colors"
                >
                  登出
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="px-6 py-2 bg-sky-500 text-white rounded-full text-sm font-semibold hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20"
              >
                登录 / 注册
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ to: string, icon: string, label: string, active: boolean }> = ({ to, icon, label, active }) => (
  <Link 
    to={to} 
    className={`flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-2 px-2 py-1 transition-all ${active ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'}`}
  >
    <i className={`fas ${icon} ${active ? 'scale-110' : ''}`}></i>
    <span className="text-[10px] md:text-sm font-medium">{label}</span>
  </Link>
);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(DB.getCurrentUser());

  const handleLogin = (userData: User) => {
    DB.setCurrentUser(userData);
    setUser(userData);
  };

  const handleLogout = () => {
    DB.setCurrentUser(null);
    setUser(null);
  };

  return (
    <HashRouter>
      <div className="min-h-screen pb-20 md:pb-0 md:pt-16">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="max-w-6xl mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/market" element={<MarketView />} />
            <Route path="/product/:id" element={<ProductDetailView user={user} />} />
            <Route path="/forum" element={<ForumView user={user} />} />
            <Route path="/messages" element={<MessagesView user={user} />} />
            <Route path="/profile" element={<ProfileView user={user} onLogout={handleLogout} />} />
            <Route path="/login" element={<LoginView onLogin={handleLogin} />} />
            <Route path="/admin" element={<AdminView user={user} />} />
            <Route path="/post-product" element={<PostProductView user={user} />} />
          </Routes>
        </main>

        <footer className="hidden md:block py-12 bg-slate-900 border-t border-slate-800">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <div className="flex justify-center space-x-6 mb-8 text-2xl text-slate-500">
              <i className="fab fa-weixin cursor-pointer hover:text-sky-400 transition-colors"></i>
              <i className="fab fa-weibo cursor-pointer hover:text-sky-400 transition-colors"></i>
              <i className="fab fa-tiktok cursor-pointer hover:text-sky-400 transition-colors"></i>
            </div>
            <p className="text-slate-500 text-sm">© 2024 MOTOLIFE 二手摩托与生活服务平台. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
