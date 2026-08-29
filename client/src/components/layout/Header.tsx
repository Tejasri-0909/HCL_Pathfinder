import React from 'react';
import { useAuthStore } from '@/store/authStore';
import { useUiStore } from '@/store/uiStore';
import { Menu, Bell, User, LogOut } from 'lucide-react';
import { Button } from '../common/Button';
import { useNavigate } from 'react-router-dom';

export const Header = () => {
  const { toggleSidebar } = useUiStore();
  const { user, clearAuth } = useAuthStore();
  const navigate = useNavigate();

  const displayName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email : 'Learner';
  const initial = user?.firstName?.[0] || user?.email?.[0] || 'U';

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <Button variant="ghost" size="sm" onClick={toggleSidebar} className="mr-4 lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <div className="text-xl font-bold text-indigo-600 flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="bg-indigo-600 text-white text-xs px-2 py-1 rounded-md font-extrabold tracking-wider">AI</span>
            PathFinder
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute top-1 right-2 h-2 w-2 rounded-full bg-emerald-500"></span>
          </Button>
          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
              {initial.toUpperCase()}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-sm font-semibold text-slate-900 leading-none">{displayName}</div>
              <div className="text-xs text-slate-500 mt-1 capitalize">{user?.role || 'Learner'}</div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout} title="Logout" className="text-slate-500 hover:text-rose-600 ml-1">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
