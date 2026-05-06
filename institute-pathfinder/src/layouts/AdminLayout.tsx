import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, Users, CreditCard, FileText,
  Briefcase, Building2, ClipboardList, LogOut, Repeat2
} from 'lucide-react';

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/admin/students', icon: Users, label: 'Students' },
  { to: '/admin/installments', icon: CreditCard, label: 'Installments' },
  { to: '/admin/documents', icon: FileText, label: 'Documents' },
  // Documents moved into Students actions (per refactor)
  { to: '/admin/training', icon: Users, label: 'Active Training' },
  { to: '/admin/applications', icon: FileText, label: 'Applications' },
  { to: '/admin/placements', icon: Briefcase, label: 'Placement Activity' },
  { to: '/admin/companies', icon: Building2, label: 'Companies' },
  { to: '/admin/inquiries', icon: ClipboardList, label: 'Inquiries' },
  
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleUserSwitch = () => {
    // Logout admin and open user login
    logout();
    navigate('/login', { state: { asUser: true } });
  };

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Sidebar */}
      <aside className="w-60 sidebar flex flex-col shrink-0">
        <div className="p-5 border-b">
          <h1 className="text-lg font-semibold text-foreground">TI CRM</h1>
          <p className="text-xs text-muted-foreground">Admin Panel</p>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              className={({ isActive }) => `nav-item ${isActive ? 'nav-item-active' : 'text-sidebar-foreground'}`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t">
          <div className="px-3 py-2 text-xs text-sidebar-foreground/70 mb-2 truncate">
            {user?.email}
          </div>
          <button
            onClick={handleUserSwitch}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-sidebar-foreground/80 hover:bg-white/5 w-full transition-colors mb-2"
          >
            <Repeat2 className="h-4 w-4" />
            Switch to User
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

      {/* Main content */}
      <main className="flex-1 overflow-auto main-content">
        <Outlet />
      </main>
    </div>
  );
}
