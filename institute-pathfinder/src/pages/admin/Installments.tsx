// import { useMemo, useState } from 'react';
import { useMemo, useState, useEffect } from 'react';
import axios from "axios";
// import { getInstallments, setInstallments } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

export default function AdminInstallments() {
  // const [installments, setLocal] = useState(()=>getInstallments());
   const [installments, setLocal] = useState([]);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [onlineMethod, setOnlineMethod] = useState('UPI');
  const [paymentRef, setPaymentRef] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState<string>('all');
  const [studentSearch, setStudentSearch] = useState('');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Edit installment
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ amount: '', dueDate: '', description: '' });

  // Add installment
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState({ amount: '', dueDate: '', description: '' });

  // Simulated schedule adjustment
  const [regenCount, setRegenCount] = useState('3');

  // new code 
  useEffect(() => {
  axios.get("http://localhost:5000/api/installments")
    .then(res => setLocal(res.data));
}, []);

  const openPayForm = (id: string) => {
    setPayingId(id);
    setPaymentMethod('Cash');
    setOnlineMethod('UPI');
    setPaymentRef('');
  };

//new code add for markPaid
  const markPaid = async (id: string, method?: string, ref?: string) => {

  await axios.patch(`http://localhost:5000/api/installments/${id}/pay`, {
    paymentMethod: method,
    paymentRef: ref
  });

  const res = await axios.get("http://localhost:5000/api/installments");
  setLocal(res.data);

  setPayingId(null);

  toast({
    title: 'Payment updated',
    description: 'Installment marked as Paid.'
  });
};

  const students = useMemo(() => {
    const map = new Map<string, { id: string; name: string }>();
    installments.forEach(i => map.set(i.studentId, { id: i.studentId, name: i.studentName }));
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [installments]);

  const filtered = useMemo(() => {
    if (selectedStudentId === 'all') return installments;
    return installments.filter(i => i.studentId === selectedStudentId);
  }, [installments, selectedStudentId]);

  const todayStr = new Date().toISOString().slice(0, 10);
  const isPast = (d?: string) => !!d && d < todayStr;
  const isOverdue = (inst: any) => inst.status !== 'Paid' && isPast(inst.dueDate);

  const studentGroups = useMemo(() => {
    const groups = new Map<string, { studentId: string; studentName: string; items: any[] }>();
    for (const inst of filtered) {
      const g = groups.get(inst.studentId);
      if (g) g.items.push(inst);
      else groups.set(inst.studentId, { studentId: inst.studentId, studentName: inst.studentName, items: [inst] });
    }
    const q = studentSearch.trim().toLowerCase();
    return Array.from(groups.values())
      .filter(g => (q ? g.studentName.toLowerCase().includes(q) : true))
      .sort((a, b) => a.studentName.localeCompare(b.studentName))
      .map(g => {
        const total = g.items.reduce((s, i) => s + (i.amount || 0), 0);
        const paid = g.items.filter(i => i.status === 'Paid').reduce((s, i) => s + (i.amount || 0), 0);
        const remaining = Math.max(0, total - paid);
        const overdueCount = g.items.filter(i => isOverdue(i)).length;
        const nextDue =
          g.items
            .filter(i => i.status !== 'Paid' && !isOverdue(i) && i.dueDate)
            .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))[0]?.dueDate
          || g.items
            .filter(i => i.status !== 'Paid' && i.dueDate)
            .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))[0]?.dueDate
          || '—';
        return { ...g, total, paid, remaining, nextDue, overdueCount };
      });
  }, [filtered, studentSearch]);

  const summary = useMemo(() => {
    const total = filtered.reduce((s, i) => s + (i.amount || 0), 0);
    const paid = filtered.filter(i => i.status === 'Paid').reduce((s, i) => s + (i.amount || 0), 0);
    const remaining = Math.max(0, total - paid);
    const nextDue = filtered
      .filter(i => i.status !== 'Paid' && !isOverdue(i) && i.dueDate)
      .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))[0]?.dueDate
      || filtered
        .filter(i => i.status !== 'Paid' && i.dueDate)
        .sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)))[0]?.dueDate
      || '—';
    return { total, paid, remaining, nextDue };
  }, [filtered]);

  const startEdit = (inst: any) => {
    if (inst.status === 'Paid') {
      toast({ title: 'Cannot edit', description: 'Paid installments are locked in demo.' });
      return;
    }
    setEditingId(inst._id);
    setEditForm({
      amount: String(inst.amount ?? ''),
      dueDate: inst.dueDate ?? '',
      description: inst.description ?? '',
    });
  };
//save edit new code

  const saveEdit = async () => {
  if (!editingId) return;

  const amt = Number(editForm.amount);

  if (Number.isNaN(amt) || amt < 0) {
    toast({ title: 'Invalid amount', description: 'Amount must be 0 or more.' });
    return;
  }

  if (editForm.dueDate && isPast(editForm.dueDate)) {
    toast({ title: 'Warning', description: 'Due date is in the past.' });
  }

  
  await axios.patch(`http://localhost:5000/api/installments/${editingId}`, {
    amount: amt,
    dueDate: editForm.dueDate,
    description: editForm.description
  });

  const res = await axios.get("http://localhost:5000/api/installments");
  setLocal(res.data);


  setEditingId(null);

  toast({ title: 'Installment updated successfully' });
};
  //add installment

const addInstallment = async () => {
  if (selectedStudentId === 'all') {
    toast({ title: 'Select a student', description: 'Choose a student before adding an installment.' });
    return;
  }

  const amt = Number(addForm.amount);
  if (Number.isNaN(amt) || amt < 0) {
    toast({ title: 'Invalid amount', description: 'Amount must be 0 or more.' });
    return;
  }

  if (!addForm.dueDate) {
    toast({ title: 'Due date required', description: 'Please select a due date.' });
    return;
  }

  const studentName = students.find(s => s.id === selectedStudentId)?.name || 'Student';

  await axios.post("http://localhost:5000/api/installments", {
    studentId: selectedStudentId,
    studentName,
    amount: amt,
    dueDate: addForm.dueDate,
    description: addForm.description || 'Custom installment'
  });

  const res = await axios.get("http://localhost:5000/api/installments");
  setLocal(res.data);

  setAddOpen(false);
  setAddForm({ amount: '', dueDate: '', description: '' });

  toast({ title: 'Schedule adjusted', description: 'New installment added.' });
};

  //delete Installment

  const deleteInstallment = async (id: string) => {
  const inst = installments.find(i => i._id === id);
  if (!inst) return;

  if (inst.status === 'Paid') {
    toast({ title: 'Cannot delete', description: 'Paid installments cannot be deleted.' });
    return;
  }

  await axios.delete(`http://localhost:5000/api/installments/${id}`);

  const res = await axios.get("http://localhost:5000/api/installments");
  setLocal(res.data);

  toast({ title: 'Installment deleted' });
};


  function addMonths(dateStr: string, months: number) {
    const d = new Date(dateStr);
    d.setMonth(d.getMonth() + months);
    return d.toISOString().slice(0, 10);
  }

  const regenerateSchedule = () => {
    if (selectedStudentId === 'all') {
      toast({ title: 'Select a student', description: 'Choose a student before adjusting schedule.' });
      return;
    }
    const count = Math.max(1, Number(regenCount) || 1);
    const forStudent = installments.filter(i => i.studentId === selectedStudentId);
    const paidItems = forStudent.filter(i => i.status === 'Paid');
    const pendingItems = forStudent.filter(i => i.status !== 'Paid');

    const totalFee = forStudent.reduce((s, i) => s + (i.amount || 0), 0);
    const paidAmt = paidItems.reduce((s, i) => s + (i.amount || 0), 0);
    const remaining = Math.max(0, totalFee - paidAmt);

    const base = Math.floor((remaining / count) * 100) / 100;
    const studentName = students.find(s => s.id === selectedStudentId)?.name || 'Student';
    const regenerated = Array.from({ length: count }, (_, idx) => {
      const amount = idx === count - 1 ? Math.round((remaining - base * (count - 1)) * 100) / 100 : base;
      return {
        id: `inst-${Date.now()}-${idx}`,
        studentId: selectedStudentId,
        studentName,
        amount,
        dueDate: addMonths(todayStr, idx),
        status: 'Pending',
        description: `Installment ${idx + 1} of ${count}`,
      };
    });

    const updated = installments
      .filter(i => i.studentId !== selectedStudentId)
      .concat(paidItems)
      .concat(regenerated);
   // setInstallments(updated);
    setLocal(updated);
    toast({ title: 'Schedule adjusted', description: `Regenerated ${count} installments for remaining fees.` });
  };

  return (
    <div className="p-6 max-w-7xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Installments</h1>

      {/* Summary + demo controls */}
      <div className="card-elevated p-5 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          {/* KPIs */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Total</p>
              <p className="text-lg font-semibold truncate">₹{summary.total.toLocaleString()}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Paid</p>
              <p className="text-lg font-semibold text-success truncate">₹{summary.paid.toLocaleString()}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Remaining</p>
              <p className="text-lg font-semibold text-warning truncate">₹{summary.remaining.toLocaleString()}</p>
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Next Due</p>
              <p className="text-lg font-semibold truncate">{summary.nextDue}</p>
            </div>
          </div>

          {/* Filters + actions */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-4">
              <p className="text-xs text-muted-foreground">Student</p>
              <select
                value={selectedStudentId}
                onChange={e => setSelectedStudentId(e.target.value)}
                className="mt-1 border rounded-md px-3 h-10 text-sm w-full bg-white"
              >
                <option value="all">All Students</option>
                {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>

            <div className="lg:col-span-4">
              <p className="text-xs text-muted-foreground">Search by name</p>
              <Input
                value={studentSearch}
                onChange={e => setStudentSearch(e.target.value)}
                placeholder="Type student name…"
                className="mt-1 w-full h-10"
              />
            </div>

            <div className="lg:col-span-3">
              <p className="text-xs text-muted-foreground">Number of Installments</p>
              <div className="mt-1 flex gap-2">
                <Input className="w-24 h-10" type="number" min={1} value={regenCount} onChange={e => setRegenCount(e.target.value)} />
                <Button className="h-10" variant="outline" onClick={regenerateSchedule}>Regenerate</Button>
              </div>
            </div>

            <div className="lg:col-span-1 flex justify-end">
              <Dialog open={addOpen} onOpenChange={setAddOpen}>
                <DialogTrigger asChild>
                  <Button className="h-10 w-full lg:w-auto">Add Installment</Button>
                </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Add Installment</DialogTitle></DialogHeader>
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-sm">Amount (₹)</label>
                    <Input type="number" value={addForm.amount} onChange={e => setAddForm(f => ({ ...f, amount: e.target.value }))} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm">Due Date</label>
                    <Input type="date" value={addForm.dueDate} onChange={e => setAddForm(f => ({ ...f, dueDate: e.target.value }))} className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm">Description</label>
                    <Input value={addForm.description} onChange={e => setAddForm(f => ({ ...f, description: e.target.value }))} className="mt-1" />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button onClick={addInstallment}>Add</Button>
                    <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
                  </div>
                </div>
              </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>

      <div className="card-elevated">
        <div className="h-1 rounded-t-xl bg-indigo-600" />
        {studentGroups.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No installments added yet. Add installments from the Students page.</p>
        ) : (
          <table className="w-full text-sm table-zebra table-fixed">
            <thead>
              <tr className="border-b bg-gray-50 sticky top-0 z-10">
                <th className="text-left p-3 font-semibold text-muted-foreground w-[36%]">Student</th>
                <th className="text-center p-3 font-semibold text-muted-foreground w-[10%]">Count</th>
                <th className="text-right p-3 font-semibold text-muted-foreground w-[14%]">Total</th>
                <th className="text-right p-3 font-semibold text-muted-foreground w-[14%]">Paid</th>
                <th className="text-right p-3 font-semibold text-muted-foreground w-[14%]">Remaining</th>
                <th className="text-left p-3 font-semibold text-muted-foreground w-[12%]">Next Due</th>
              </tr>
            </thead>
            {studentGroups.map(g => {
              const open = !!expanded[g.studentId];
              const itemsSorted = [...g.items].sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));
              return (
                <tbody key={g.studentId}>
                  <tr
                    className="hover:cursor-pointer hover:bg-gray-50 transition-colors"
                    onClick={() => setExpanded(prev => ({ ...prev, [g.studentId]: !open }))}
                  >
                    <td className="p-3 text-foreground align-middle">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          className="h-8 w-8 inline-flex items-center justify-center rounded-md border bg-white hover:bg-gray-100 text-gray-700 shadow-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpanded(prev => ({ ...prev, [g.studentId]: !open }));
                          }}
                          aria-label={open ? 'Collapse installments' : 'Expand installments'}
                        >
                          <span className={`transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
                        </button>
                        <div className="min-w-0 flex-1 flex items-center justify-between gap-3">
                          <div className="font-semibold truncate">{g.studentName}</div>
                          <div className="flex items-center gap-2 shrink-0">
                            {g.overdueCount ? (
                              <span className="inline-flex items-center rounded-full bg-red-100 text-red-700 px-2 py-0.5 text-xs font-medium">
                                {g.overdueCount} overdue
                              </span>
                            ) : (
                              <span className="inline-flex items-center rounded-full bg-emerald-100 text-emerald-700 px-2 py-0.5 text-xs font-medium">
                                On track
                              </span>
                            )}
                            <span className="inline-flex items-center rounded-full bg-gray-100 text-gray-700 px-2 py-0.5 text-xs font-medium">
                              {g.items.filter(i => i.status === 'Paid').length}/{g.items.length} paid
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-center text-muted-foreground align-middle">{g.items.length}</td>
                    <td className="p-3 text-right text-foreground font-medium tabular-nums align-middle">₹{Number(g.total || 0).toLocaleString()}</td>
                    <td className="p-3 text-right text-success font-medium tabular-nums align-middle">₹{Number(g.paid || 0).toLocaleString()}</td>
                    <td className="p-3 text-right text-warning font-medium tabular-nums align-middle">₹{Number(g.remaining || 0).toLocaleString()}</td>
                    <td className="p-3 text-muted-foreground whitespace-nowrap align-middle">{g.nextDue}</td>
                  </tr>

                  {open ? (
                    <tr>
                      <td colSpan={6} className="p-0">
                        <div className="bg-white border-t">
                          <div className="px-4 py-3 bg-gray-50 border-b">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                              <div className="text-sm font-semibold text-foreground">Installment details</div>
                              <div className="text-xs text-muted-foreground">
                                Click <span className="font-medium text-foreground">Mark Paid</span> to record payment.
                              </div>
                            </div>
                          </div>
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b bg-muted/20">
                                <th className="text-left p-3 font-semibold text-muted-foreground w-[38%]">Description</th>
                                <th className="text-right p-3 font-semibold text-muted-foreground w-[14%]">Amount</th>
                                <th className="text-left p-3 font-semibold text-muted-foreground w-[14%]">Due Date</th>
                                <th className="text-left p-3 font-semibold text-muted-foreground w-[14%]">Status</th>
                                <th className="text-left p-3 font-semibold text-muted-foreground w-[20%]">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {itemsSorted.map(inst => {
                                const overdue = isOverdue(inst);
                                const rowHighlight = (!overdue && inst.status !== 'Paid' && inst.dueDate === summary.nextDue) ? 'ring-1 ring-indigo-200' : '';
                                return (
                                  <tr key={inst._id} className="border-b last:border-b-0 hover:bg-gray-50">
                                    <td className="p-3 text-muted-foreground">{inst.description}</td>
                                    <td className="p-3 text-right text-foreground font-medium">₹{inst.amount.toLocaleString()}</td>
                                    <td className="p-3 text-muted-foreground">{inst.dueDate}</td>
                                    <td className="p-3">
                                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${overdue ? 'badge-overdue' : `badge-${inst.status.toLowerCase()}`}`}>
                                        {overdue ? 'Overdue' : inst.status}
                                      </span>
                                    </td>
                                    <td className="p-3">
                                      <div className={`flex items-center gap-2 ${rowHighlight}`}>
                                        <Button variant="outline" size="sm" onClick={() => startEdit(inst)} disabled={inst.status === 'Paid'}>
                                          Edit
                                        </Button>
                                        <Button variant="ghost" size="sm" onClick={() => deleteInstallment(inst._id)} disabled={inst.status === 'Paid'}>
                                          Delete
                                        </Button>
                                        {inst.status !== 'Paid' && (
                                          <Dialog open={payingId === inst._id} onOpenChange={(open2) => { if (!open2) setPayingId(null); }}>
                                            <DialogTrigger asChild>
                                              <Button variant="outline" size="sm" onClick={() => openPayForm(inst._id)}>Mark Paid</Button>
                                            </DialogTrigger>
                                            <DialogContent>
                                              <DialogHeader>
                                                <DialogTitle>Mark Installment Paid</DialogTitle>
                                              </DialogHeader>
                                              <div className="space-y-3 pt-2">
                                                <div>
                                                  <label className="text-sm">Payment Method</label>
                                                  <select value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)} className="mt-1 w-full border rounded-md px-2 py-2">
                                                    <option>Cash</option>
                                                    <option>Online</option>
                                                    <option>Other</option>
                                                  </select>
                                                </div>
                                                {paymentMethod === 'Online' && (
                                                  <div>
                                                    <label className="text-sm">Online Method</label>
                                                    <select value={onlineMethod} onChange={e => setOnlineMethod(e.target.value)} className="mt-1 w-full border rounded-md px-2 py-2">
                                                      <option>UPI</option>
                                                      <option>Card</option>
                                                      <option>Netbanking</option>
                                                    </select>
                                                  </div>
                                                )}
                                                <div>
                                                  <label className="text-sm">Payment Reference / Transaction ID</label>
                                                  <Input value={paymentRef} onChange={e => setPaymentRef(e.target.value)} className="mt-1" />
                                                </div>
                                                <div className="flex gap-2 justify-end">
                                                  <Button onClick={() => markPaid(inst._id, paymentMethod === 'Online' ? onlineMethod : paymentMethod, paymentRef)}>Confirm Paid</Button>
                                                  <Button variant="ghost" onClick={() => setPayingId(null)}>Cancel</Button>
                                                </div>
                                              </div>
                                            </DialogContent>
                                          </Dialog>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              );
            })}
          </table>
        )}
      </div>

      {/* Edit dialog */}
      <Dialog open={!!editingId} onOpenChange={(open) => { if (!open) setEditingId(null); }}>
        <DialogContent>
          <DialogHeader><DialogTitle>Edit Installment</DialogTitle></DialogHeader>
          <div className="space-y-3 pt-2">
            <div>
              <label className="text-sm">Amount (₹)</label>
              <Input type="number" value={editForm.amount} onChange={e => setEditForm(f => ({ ...f, amount: e.target.value }))} className="mt-1" />
            </div>
            <div>
              <label className="text-sm">Due Date</label>
              <Input type="date" value={editForm.dueDate} onChange={e => setEditForm(f => ({ ...f, dueDate: e.target.value }))} className="mt-1" />
            </div>
            <div>
              <label className="text-sm">Description</label>
              <Input value={editForm.description} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} className="mt-1" />
            </div>
            <div className="flex justify-end gap-2">
              <Button onClick={saveEdit}>Save</Button>
              <Button variant="ghost" onClick={() => setEditingId(null)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
