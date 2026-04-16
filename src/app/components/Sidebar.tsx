import { Link, useLocation, useNavigate } from 'react-router';
import { 
  Home, 
  AlertCircle, 
  Package, 
  Search, 
  FileText, 
  MessageSquare, 
  User, 
  LogOut,
  Menu,
  X,
  Bell
} from 'lucide-react';
import { authService } from '../utils/auth';
import { db } from '../utils/database';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  // Count unread messages
  const unreadCount = user
    ? db.getMessages().filter(m => m.receiverId === user.id && !m.read).length
    : 0;

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const menuItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/report-lost', icon: AlertCircle, label: 'Report Lost Item' },
    { path: '/report-found', icon: Package, label: 'Report Found Item' },
    { path: '/browse', icon: Search, label: 'Browse Items' },
    { path: '/my-reports', icon: FileText, label: 'My Reports' },
    { path: '/messages', icon: MessageSquare, label: 'Messages', badge: unreadCount },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <aside 
        className={`
          fixed top-0 left-0 h-full w-64 bg-black text-white flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0 z-50 pointer-events-auto' : '-translate-x-full z-0 pointer-events-none'}
          lg:translate-x-0 lg:relative lg:flex lg:z-auto lg:pointer-events-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-[#9d4edd] to-[#e4c1f9] bg-clip-text text-transparent">
              WhereIsMyStuff
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Campus Lost & Found</p>
          </div>
          <button 
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="px-4 py-3 border-b border-gray-800">
            <Link
              to="/profile"
              onClick={onClose}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-900 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {user.name?.[0] || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                <p className="text-xs text-gray-500 truncate">{user.email}</p>
              </div>
            </Link>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`
                  flex items-center justify-between px-4 py-3 rounded-xl transition-all
                  ${isActive 
                    ? 'bg-gradient-to-r from-[#9d4edd] to-[#c77dff] text-white shadow-md shadow-[#9d4edd]/30' 
                    : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon size={19} />
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                {item.badge && item.badge > 0 && (
                  <span className="w-5 h-5 bg-[#e4c1f9] text-[#3c096c] rounded-full text-xs flex items-center justify-center font-bold">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom: Logout */}
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-400 hover:bg-red-900/20 hover:text-red-400 transition-all"
          >
            <LogOut size={19} />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}

interface TopBarProps {
  onMenuClick: () => void;
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const user = authService.getCurrentUser();
  
  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-black text-white flex items-center justify-between px-4 z-30 border-b border-gray-800">
      <button onClick={onMenuClick} className="text-white hover:text-[#e4c1f9] transition-colors">
        <Menu size={24} />
      </button>
      <h1 className="text-lg font-bold bg-gradient-to-r from-[#9d4edd] to-[#e4c1f9] bg-clip-text text-transparent">
        WhereIsMyStuff
      </h1>
      <Link to="/profile" className="w-8 h-8 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#c77dff] flex items-center justify-center text-white text-sm font-bold">
        {user?.name?.[0] || 'U'}
      </Link>
    </div>
  );
}
