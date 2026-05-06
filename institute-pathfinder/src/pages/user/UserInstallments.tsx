import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getInstallments } from '@/data/mockData';

export default function UserInstallments() {
  const { user } = useAuth();
  const [installments] = useState(() => getInstallments().filter(i => i.studentId === user?.id));

  const total = installments.reduce((s, i) => s + i.amount, 0);
  const paid = installments.filter(i => i.status === 'Paid').reduce((s, i) => s + i.amount, 0);

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">My Installments</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">Total Fees</p>
          <p className="text-2xl font-semibold text-foreground mt-1">₹{total.toLocaleString()}</p>
        </div>
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">Paid</p>
          <p className="text-2xl font-semibold text-success mt-1">₹{paid.toLocaleString()}</p>
        </div>
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">Remaining</p>
          <p className="text-2xl font-semibold text-warning mt-1">₹{(total - paid).toLocaleString()}</p>
        </div>
      </div>

      <div className="card-elevated">
        {installments.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No installments assigned yet.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Description</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Amount</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Due Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {installments.map(inst => (
                <tr key={inst.id}>
                  <td className="p-3 text-foreground">{inst.description}</td>
                  <td className="p-3 text-foreground">₹{inst.amount.toLocaleString()}</td>
                  <td className="p-3 text-muted-foreground">{inst.dueDate}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border badge-${inst.status.toLowerCase()}`}>
                      {inst.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
