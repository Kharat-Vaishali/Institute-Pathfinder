import { useState } from 'react';
import axios from "axios";
const API = "http://localhost:5000/api/applications";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import { useEffect } from 'react';

interface User {
  id: string;
  status?: 'Converted' | 'Training' | 'Placement';
}

type PlacementStatus = 'Applied' | 'Interview' | 'Selected' | 'Placed';

export default function AdminPlacements() {
  type Application = {
  _id: string;
  studentName: string;
  companyName: string;
  status: PlacementStatus;
  salary?: string;
};
 const [applications, setLocal] = useState<Application[]>([]);

  // On mount, remove any applications for students who are not in Placement status,
  // and keep UI in sync with storage on updates

  useEffect(() => {
  const cleanup = async () => {
    try {
      const res = await axios.get(API);

      // same logic: filter only Placement (now based on status)
      const remaining = res.data.filter((a: Application) => a.status === "Placed");

      setLocal(remaining);
    } catch (err) {
      console.error("Error fetching placements:", err);
    }
  };

  cleanup();

  const onUsersUpdated = () => cleanup();
  const onAppsUpdated = () => cleanup();

  window.addEventListener('usersUpdated', onUsersUpdated);
  window.addEventListener('applicationsUpdated', onAppsUpdated);

  return () => {
    window.removeEventListener('usersUpdated', onUsersUpdated);
    window.removeEventListener('applicationsUpdated', onAppsUpdated);
  };
}, []);
const updateStatus = async (id: string, status: PlacementStatus) => {
  await axios.patch(`${API}/${id}`, { status });

  const res = await axios.get(API);
 const placed = res.data.filter((a: Application) => a.status === "Placed");
  setLocal(placed);
};

const updateSalary = async (id: string, salary: string) => {
  await axios.patch(`${API}/${id}`, { salary });

  const res = await axios.get(API);
 const placed = res.data.filter((a: Application) => a.status === "Placed");
  setLocal(placed);
};

  return (
    <div className="p-6 max-w-7xl">
  <h1 className="text-2xl font-semibold text-foreground mb-6">Placement Activity</h1>

      <div className="card-elevated">
        {applications.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No applications to manage yet.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Company</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Salary</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app._id}>
                  <td className="p-3 text-foreground font-medium">{app.studentName}</td>
                  <td className="p-3 text-muted-foreground">{app.companyName}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border badge-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <Input
                      className="w-28 h-8 text-xs"
                      placeholder="e.g. 5 LPA"
                      value={app.salary || ''}
                      onChange={e => updateSalary(app._id, e.target.value)}
                    />
                  </td>
                  <td className="p-3">
                    <Select
                      value={app.status}
                      onValueChange={(val) => updateStatus(app._id, val as PlacementStatus)}
                    >
                      <SelectTrigger className="w-32 h-8 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Applied">Applied</SelectItem>
                        <SelectItem value="Interview">Interview</SelectItem>
                        <SelectItem value="Selected">Selected</SelectItem>
                        <SelectItem value="Placed">Placed</SelectItem>
                      </SelectContent>
                    </Select>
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
