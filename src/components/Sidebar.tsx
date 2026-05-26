import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, FileSearch, Compass, MessageSquare, Settings, LogOut, FileSearch as Logo, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';

const sidebarLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/dashboard/analysis', icon: FileSearch, label: 'Resume Analysis' },
  { to: '/career-guidance', icon: Compass, label: 'Career Guidance' },
  { to: '/dashboard/interview', icon: MessageSquare, label: 'Interview Prep' },
  { to: '/dashboard/settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { isDark } = useTheme();
  const location = useLocation();

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      <aside className={`fixed top-0 left-0 h-full z-50 w-64 transition-transform duration-300 lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      } ${isDark ? 'bg-gray-950 border-gray-800' : 'bg-white border-gray-200'} border-r`}>
        <div className="flex items-center justify-between h-16 px-4 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <Logo className="w-4 h-4 text-white" />
            </div>
            <span className={`font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Resume<span className="text-blue-500">AI</span>
            </span>
          </Link>
          <button onClick={onClose} className={`lg:hidden p-1 rounded ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-3 space-y-1 mt-2">
          {sidebarLinks.map(link => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                    : isDark ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.label}
                {active && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className={`absolute bottom-0 left-0 right-0 p-3 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${
              isDark ? 'text-red-400 hover:bg-red-500/10' : 'text-red-600 hover:bg-red-50'
            } transition-colors`}
          >
            <LogOut className="w-5 h-5" />
            Logout
          </Link>
        </div>
      </aside>
    </>
  );
}
