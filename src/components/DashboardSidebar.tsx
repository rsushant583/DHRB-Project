
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  FileText, 
  Bell, 
  UserCircle, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  Users,
  BarChart,
  Shield
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const DashboardSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  // Define navigation links based on user role
  const getNavLinks = () => {
    const commonLinks = [
      { name: 'Dashboard', path: '/dashboard', icon: Home },
      { name: 'Records', path: '/records', icon: FileText },
      { name: 'Notifications', path: '/notifications', icon: Bell },
      { name: 'Profile', path: '/profile', icon: UserCircle },
    ];

    if (user?.role === 'doctor') {
      return [
        ...commonLinks,
        { name: 'Patients', path: '/patients', icon: Users },
      ];
    } else if (user?.role === 'admin') {
      return [
        ...commonLinks,
        { name: 'Users', path: '/users', icon: Users },
        { name: 'Analytics', path: '/analytics', icon: BarChart },
        { name: 'Security', path: '/security', icon: Shield },
      ];
    }

    return commonLinks;
  };

  const navLinks = getNavLinks();

  return (
    <div 
      className={`h-screen bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 ${
        isCollapsed ? 'w-20' : 'w-64'
      } fixed left-0 top-0 z-30`}
    >
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-health-400 to-health-600 flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-xl">D</span>
            </div>
            {!isCollapsed && (
              <span className="font-bold text-xl tracking-tight">DHRB</span>
            )}
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto py-6 px-3">
          <ul className="space-y-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              const LinkIcon = link.icon;
              
              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`flex items-center ${
                      isCollapsed ? 'justify-center' : 'justify-start'
                    } px-3 py-3 rounded-lg transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group ${
                      isActive 
                        ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                        : 'text-sidebar-foreground'
                    }`}
                  >
                    <LinkIcon className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
                    {!isCollapsed && <span>{link.name}</span>}
                    {isCollapsed && (
                      <div className="absolute left-20 bg-popover text-popover-foreground px-3 py-2 rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                        {link.name}
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-sidebar-border">
          <ul className="space-y-2">
            <li>
              <Link
                to="/settings"
                className={`flex items-center ${
                  isCollapsed ? 'justify-center' : 'justify-start'
                } px-3 py-3 rounded-lg transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group ${
                  location.pathname === '/settings' 
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground'
                }`}
              >
                <Settings className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
                {!isCollapsed && <span>Settings</span>}
                {isCollapsed && (
                  <div className="absolute left-20 bg-popover text-popover-foreground px-3 py-2 rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    Settings
                  </div>
                )}
              </Link>
            </li>
            <li>
              <button
                onClick={logout}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center' : 'justify-start'
                } px-3 py-3 rounded-lg transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground group text-sidebar-foreground`}
              >
                <LogOut className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
                {!isCollapsed && <span>Logout</span>}
                {isCollapsed && (
                  <div className="absolute left-20 bg-popover text-popover-foreground px-3 py-2 rounded-md whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    Logout
                  </div>
                )}
              </button>
            </li>
          </ul>
        </div>

        {/* Toggle Button */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-4 top-20 h-8 w-8 rounded-full bg-white dark:bg-slate-800 border border-border shadow-md flex items-center justify-center"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
};

export default DashboardSidebar;
