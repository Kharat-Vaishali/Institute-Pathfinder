import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getApplications } from '@/data/mockData';

export default function UserApplications() {
  const { user } = useAuth();
  const [applications] = useState(() => getApplications().filter(a => a.studentId === user?.id));

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">My Applications</h1>

      <div className="card-elevated">
        {applications.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">You haven't applied to any companies yet. Browse available companies to apply.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Company</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Applied Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Salary</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  <td className="p-3 text-foreground font-medium">{app.companyName}</td>
                  <td className="p-3 text-muted-foreground">{app.appliedDate}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border badge-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3 text-foreground">{app.salary || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
