import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
// import { getInstallments, setInstallments } from '@/data/mockData';
import axios from "axios";
const API = "http://localhost:5000/api/inquiries";
interface UserItem {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  converted?: boolean;
  role?: string;
  domains?: string[];
}

export default function Inquiries() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [convertingId, setConvertingId] = useState<string | null>(null);
  const [openAdd, setOpenAdd] = useState(false);

const [newInquiry, setNewInquiry] = useState({
  name: "",
  email: "",
  phone: "",
  domains: [] as string[],
});

  // conversion form state
  const [totalFees, setTotalFees] = useState('');
  const [splitInstallments, setSplitInstallments] = useState(false);
  const [installmentCount, setInstallmentCount] = useState('1');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [joinDate, setJoinDate] = useState(() => new Date().toISOString().slice(0, 10));
  const domainOptions = ['Data Science','Full Stack','Android','RPA','Digital Marketing','Cyber Security','DevOps','Cloud','AI/ML','QA/Testing'];
  const [selectedDomains, setSelectedDomains] = useState<string[]>([]);
  const [convertedBy, setConvertedBy] = useState('');

  // useEffect(() => {
  //   const all: UserItem[] = JSON.parse(localStorage.getItem('ticrm_users') || '[]');
  //   const inquiries = all.filter(u => u.role !== 'admin' && !u.converted);
  //   setUsers(inquiries);
  // }, []);

  useEffect(() => {
  const loadInquiries = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  loadInquiries();
}, []);

const openConvertForm = (id: string) => {
  const u = users.find(x => x._id === id);

  setSelectedDomains(u?.domains || []);
  setTotalFees('');
  setSplitInstallments(false);
  setInstallmentCount('1');
  setPaymentMethod('Cash');
  setJoinDate(new Date().toISOString().slice(0,10));
  setConvertedBy('');
  setConvertingId(id);
};
  function addMonths(dateStr: string, months: number) {
    const d = new Date(dateStr);
    d.setMonth(d.getMonth() + months);
    return d.toISOString().slice(0,10);
  }

  const submitConvert = async () => {
  if (!convertingId) return;

  try {
    await axios.post(`${API}/${convertingId}/convert`, {
      course: selectedDomains[0] || "Full Stack",
      joinDate,
      convertedBy
    });

    setUsers(prev =>
      prev.filter(u => u._id !== convertingId)
    );

    setConvertingId(null);
  } catch (err) {
    console.error(err);
  }
};

const handleAddInquiry = async () => {
  try {
    await axios.post(API, newInquiry);

    const res = await axios.get(API);
    setUsers(res.data);

    setNewInquiry({
      name: "",
      email: "",
      phone: "",
      domains: [],
    });

    setOpenAdd(false);
  } catch (err) {
    console.error(err);
  }
};


  return (
    <div className="p-6">
      {/* <h2 className="text-lg font-semibold mb-4">Inquiries</h2> */}
      <div className="flex items-center justify-between mb-4">
  <h2 className="text-lg font-semibold">Inquiries</h2>

  <Dialog open={openAdd} onOpenChange={setOpenAdd}>
    <DialogTrigger asChild>
      <Button>Add Inquiry</Button>
    </DialogTrigger>

    <DialogContent>
      <DialogHeader>
        <DialogTitle>Add New Inquiry</DialogTitle>
      </DialogHeader>

      <div className="space-y-4 pt-2">
        <input
          placeholder="Name"
          value={newInquiry.name}
          onChange={(e) =>
            setNewInquiry({
              ...newInquiry,
              name: e.target.value
            })
          }
          className="w-full border rounded-md px-3 py-2"
        />

        <input
          placeholder="Email"
          value={newInquiry.email}
          onChange={(e) =>
            setNewInquiry({
              ...newInquiry,
              email: e.target.value
            })
          }
          className="w-full border rounded-md px-3 py-2"
        />

        <input
          placeholder="Phone"
          value={newInquiry.phone}
          onChange={(e) =>
            setNewInquiry({
              ...newInquiry,
              phone: e.target.value
            })
          }
          className="w-full border rounded-md px-3 py-2"
        />

        <Button
          className="w-full"
          onClick={handleAddInquiry}
        >
          Save Inquiry
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</div>
      <div className="mb-4 flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={async () => {
           const res = await axios.get("http://localhost:5000/api/students");
const converted = res.data;
            const header = ['Student Name','Domains','Date Registered','Converted Date','Converted By'];
            const rows = converted.map(u => [
              `"${u.name || ''}"`,
              `"${(u.domains || []).join('; ')}"`,
              `"${u.joinDate || ''}"`,
              `"${u.convertedAt || ''}"`,
              `"${u.convertedBy || ''}"`,
            ]);
            const csv = [header.join(','), ...rows.map(r => r.join(','))].join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'student_conversions.csv';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
          }}
        >
          Export Conversions (CSV)
        </Button>
      </div>
      {users.length === 0 ? (
        <p className="text-sm text-muted-foreground">No pending inquiries.</p>
      ) : (
        <div className="space-y-3">
          {users.map(u => (
            <div key={u._id} className="p-3 bg-card rounded-md flex items-center justify-between">
              <div>
                <div className="font-medium">{u.name}</div>
                <div className="text-xs text-muted-foreground">{u.email}</div>
              </div>
              <div className="flex items-center gap-2">
                <Dialog open={convertingId === u._id} onOpenChange={(open) => { if (!open) setConvertingId(null); }}>
                  <DialogTrigger asChild>
                    <Button onClick={() => openConvertForm(u._id)}>Convert</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Convert {u.name}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-3 pt-2">
                      <div>
                        <label className="text-sm">Total Fees (₹)</label>
                        <input type="number" value={totalFees} onChange={e => setTotalFees(e.target.value)} className="mt-1 w-full border rounded-md px-2 py-2" />
                      </div>
                      <div>
                        <label className="inline-flex items-center gap-2">
                          <input type="checkbox" checked={splitInstallments} onChange={e => setSplitInstallments(e.target.checked)} />
                          <span className="text-sm">Split into installments</span>
                        </label>
                        {splitInstallments && (
                          <div className="mt-2">
                            <label className="text-sm">Number of installments</label>
                            <input type="number" min={1} value={installmentCount} onChange={e => setInstallmentCount(e.target.value)} className="mt-1 w-40 border rounded-md px-2 py-2" />
                          </div>
                        )}
                      </div>
                      {!splitInstallments && (
                        <div>
                          <label className="text-sm">Payment Method</label>
                          <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="mt-1 w-full border rounded-md px-2 py-2">
                            <option>Cash</option>
                            <option>Online</option>
                            <option>Other</option>
                          </select>
                        </div>
                      )}
                      <div>
                        <label className="text-sm">Date of Joining</label>
                        <input type="date" value={joinDate} onChange={e => setJoinDate(e.target.value)} className="mt-1 w-full border rounded-md px-2 py-2" />
                      </div>
                      <div>
                        <label className="text-sm">Converted By (Staff Name)</label>
                        <input
                          type="text"
                          value={convertedBy}
                          onChange={e => setConvertedBy(e.target.value)}
                          placeholder="Enter staff name who attended this candidate"
                          className="mt-1 w-full border rounded-md px-2 py-2"
                        />
                      </div>
                      <div>
                        <label className="text-sm">Assign Domain(s)</label>
                        <div className="mt-1 grid gap-2 max-h-40 overflow-auto border rounded-md p-2">
                          {domainOptions.map(d => {
                            const checked = selectedDomains.includes(d);
                            return (
                              <label key={d} className="inline-flex items-center gap-2 text-sm">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={(e) => {
                                    if (e.target.checked) setSelectedDomains(prev => [...prev, d]);
                                    else setSelectedDomains(prev => prev.filter(x => x !== d));
                                  }}
                                />
                                <span className="text-muted-foreground">{d}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                      <div className="flex gap-2 justify-end mt-3">
                        <Button onClick={submitConvert}>Convert & Save</Button>
                        <Button variant="ghost" onClick={() => setConvertingId(null)}>Cancel</Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

