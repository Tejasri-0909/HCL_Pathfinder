import React from 'react';
import { cn } from '@/utils/cn';
import { NavLink } from 'react-router-dom';
import { useUiStore } from '@/store/uiStore';
import { 
  LayoutDashboard, 
  Map, 
  BookOpen, 
  Target, 
  Briefcase, 
  TrendingUp, 
  MessageSquare, 
  Lightbulb, 
  MessageCircle 
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Learning Path', href: '/learning-path', icon: Map },
  { name: 'Courses', href: '/courses', icon: BookOpen },
  { name: 'Skills', href: '/skills', icon: Target },
  { name: 'Projects', href: '/projects', icon: Briefcase },
  { name: 'Progress', href: '/progress', icon: TrendingUp },
  { name: 'AI Assistant', href: '/ai-assistant', icon: MessageSquare },
  { name: 'Recommendations', href: '/recommendations', icon: Lightbulb },
  { name: 'Feedback', href: '/feedback', icon: MessageCircle },
];

export const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useUiStore();

  return (
    <>
      <div 
        className={cn(
          "fixed inset-0 z-20 bg-slate-900/50 lg:hidden",
          sidebarOpen ? "block" : "hidden"
        )} 
        onClick={toggleSidebar} 
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 transform bg-white border-r border-slate-200 transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:block",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-full flex flex-col py-4 overflow-y-auto">
          <nav className="flex-1 space-y-1 px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary-50 text-primary-600"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )
                }
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
};
