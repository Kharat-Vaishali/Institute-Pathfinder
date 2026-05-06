import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  User, FileUp, CreditCard, ClipboardList,
  Building2, LogOut, Shield
} from 'lucide-react';

const baseNav = [
  { to: '/dashboard', icon: User, label: 'My Profile' },
];

const convertedNav = [
  { to: '/dashboard/resume', icon: FileUp, label: 'Upload Resume' },
  { to: '/dashboard/installments', icon: CreditCard, label: 'My Installments' },
  { to: '/dashboard/applications', icon: ClipboardList, label: 'My Applications' },
  { to: '/dashboard/companies', icon: Building2, label: 'Available Companies' },
];

export default function UserLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleAdminLogin = () => {
    // Logout current user and open admin login
    logout();
    navigate('/login', { state: { asAdmin: true } });
  };

  return (
    <div className="min-h-screen flex bg-surface">
      <aside className="w-60 sidebar flex flex-col shrink-0">
        <div className="p-5 border-b">
          <h1 className="text-lg font-semibold text-foreground">TI CRM</h1>
          <p className="text-xs text-muted-foreground">Student Portal</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {[...baseNav, ...(user?.converted ? convertedNav : [])].map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : 'text-sidebar-foreground'}`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t">
          <div className="px-3 py-2 text-xs text-sidebar-foreground/70 mb-2 truncate">
            {user?.name}
          </div>
            <button
              onClick={handleAdminLogin}
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground/80 hover:bg-white/5 w-full transition-colors mb-2"
            >
              <Shield className="h-4 w-4" />
              Admin Login
            </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground/80 hover:bg-white/5 w-full transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto main-content">
        <Outlet />
      </main>
    </div>
  );
}
