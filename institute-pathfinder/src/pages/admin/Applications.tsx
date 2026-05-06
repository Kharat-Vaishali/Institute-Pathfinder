

import { useState , useEffect } from 'react';
import axios from "axios";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Plus } from 'lucide-react';

const API = "http://localhost:5000/api/applications";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';

type PlacementStatus = 'Applied' | 'Interview' | 'Selected' | 'Placed';

export default function AdminApplications() {
  type Application = {
  _id: string;
  studentName: string;
  companyName: string;
  appliedDate: string;
  status: PlacementStatus;
};
 const [applications, setLocal] = useState<Application[]>([]);
 const [students, setStudents] = useState([]);
 const [companies, setCompanies] = useState([]);
 const [open, setOpen] = useState(false);

const [form, setForm] = useState({
  studentId: '',
  studentName: '',
  companyName: '',
  appliedDate: '',
});
  useEffect(() => {
  const loadData = async () => {
    const appRes = await axios.get(API);
    setLocal(appRes.data);

    const studentRes = await axios.get("http://localhost:5000/api/students");
    setStudents(studentRes.data);

    const companyRes = await axios.get("http://localhost:5000/api/companies");
setCompanies(companyRes.data);
  };

  loadData();
}, []);
const updateStatus = async (id: string, status: PlacementStatus) => {
  if (!id) return;

  await axios.patch(`${API}/${id}`, { status });

  const res = await axios.get(API);
  setLocal(res.data);
};

const handleAdd = async () => {
  await axios.post(API, {
    studentId: form.studentId,
    studentName: form.studentName,
    companyName: form.companyName,
    appliedDate: form.appliedDate,
    status: "Applied"
  });

  const res = await axios.get(API);
  setLocal(res.data);

  setForm({
    studentId: '',
    studentName: '',
    companyName: '',
    appliedDate: '',
  });

  setOpen(false);
};
  return (
    <div className="p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
  <h1 className="text-2xl font-semibold text-foreground">
    All Applications
  </h1>

  <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>
      <Button>
        <Plus className="h-4 w-4 mr-2" />
        Add Application
      </Button>
    </DialogTrigger>

    <DialogContent>
      <DialogHeader>
        <DialogTitle>Add New Application</DialogTitle>
      </DialogHeader>

      <div className="space-y-4 pt-2">
      
<div>
  <Label>Select Student</Label>

  <Select
    onValueChange={(value) => {
      const selectedStudent = students.find(
        (student) => student._id === value
      );

      if (selectedStudent) {
        setForm((f) => ({
          ...f,
          studentId: selectedStudent._id,
          studentName: selectedStudent.name,
        }));
      }
    }}
  >
    <SelectTrigger className="mt-1">
      <SelectValue placeholder="Select Student" />
    </SelectTrigger>

    <SelectContent>
      {students.map((student) => (
        <SelectItem key={student._id} value={student._id}>
          {student.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>
       <div>
  <Label>Select Company</Label>

  <Select
    onValueChange={(value) =>
      setForm((f) => ({
        ...f,
        companyName: value,
      }))
    }
  >
    <SelectTrigger className="mt-1">
      <SelectValue placeholder="Select Company" />
    </SelectTrigger>

    <SelectContent>
      {companies.map((company) => (
        <SelectItem
          key={company._id}
          value={company.name}
        >
          {company.name}
        </SelectItem>
      ))}
    </SelectContent>
  </Select>
</div>

        <div>
          <Label>Applied Date</Label>
          <Input
            type="date"
            value={form.appliedDate}
            onChange={(e) =>
              setForm(f => ({ ...f, appliedDate: e.target.value }))
            }
            className="mt-1"
          />
        </div>

        <Button onClick={handleAdd} className="w-full">
          Save Application
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</div>

      <div className="card-elevated">
        {applications.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No applications yet.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Student</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Company</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Applied Date</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Update Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app._id}>
                  <td className="p-3 text-foreground font-medium">{app.studentName}</td>
                  <td className="p-3 text-muted-foreground">{app.companyName}</td>
                  <td className="p-3 text-muted-foreground">{app.appliedDate}</td>
                  <td className="p-3">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border badge-${app.status.toLowerCase()}`}>
                      {app.status}
                    </span>
                  </td>
                  <td className="p-3">
                    <Select value={app.status} onValueChange={(val) => updateStatus(app._id, val as PlacementStatus)}>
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
