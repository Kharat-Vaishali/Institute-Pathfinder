import { useAuth } from '@/contexts/AuthContext';
import { getApplications, getInstallments } from '@/data/mockData';
import { Mail, Phone, BookOpen, Calendar } from 'lucide-react';

export default function UserProfile() {
  const { user } = useAuth();
  const applications = getApplications().filter(a => a.studentId === user?.id);
  const installments = getInstallments().filter(i => i.studentId === user?.id);

  if (!user) return null;

  const infoItems = [
    { icon: Mail, label: 'Email', value: user.email },
    { icon: Phone, label: 'Phone', value: user.phone },
    { icon: BookOpen, label: 'Course', value: user.course || 'Not specified' },
    { icon: Calendar, label: 'Joined', value: user.joinDate },
  ];

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-3xl font-semibold text-foreground mb-6">My Profile</h1>

      <div className="card-elevated p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-20 w-20 rounded-full bg-indigo-600 flex items-center justify-center">
            <span className="text-2xl font-semibold text-white">{user.name.charAt(0)}</span>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-foreground">{user.name}</h2>
            <p className="text-sm text-muted-foreground">Student</p>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4">
            {infoItems.map(item => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-md bg-surface">
                <item.icon className="h-5 w-5 text-indigo-600" />
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">Applications</p>
          <p className="text-3xl font-semibold text-foreground mt-1">{applications.length}</p>
        </div>
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">Pending Fees</p>
          <p className="text-3xl font-semibold text-foreground mt-1">
            {installments.filter(i => i.status === 'Pending').length}
          </p>
        </div>
      </div>
    </div>
  );
}
