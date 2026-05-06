import { useState ,useEffect } from 'react';
import axios from "axios";
const API = "http://localhost:5000/api/companies";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger
} from '@/components/ui/dialog';
import { Plus } from 'lucide-react';

export default function AdminCompanies() {
  const [companies, setLocal] = useState([]);
  //new added 

    useEffect(() => {
  axios.get(API)
    .then(res => setLocal(res.data));
}, []);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<{ name: string; industry: string; domain: string[]; location: string; positions: string; salary: string }>({
    name: '',
    industry: '',
    domain: [],
    location: '',
    positions: '',
    salary: '',
  });
  const [filterDomains, setFilterDomains] = useState<string[]>([]);
//new code
  type Company = {
  _id?: string;
  name: string;
  industry: string;
  domain?: string[];
  location: string;
  positions: number;
  salary: string;
  addedDate: string;
};
  const [editing, setEditing] = useState<Company | null>(null);
  const [editForm, setEditForm] = useState<{ name: string; industry: string; domain: string[]; location: string; positions: string; salary: string }>({
    name: '',
    industry: '',
    domain: [],
    location: '',
    positions: '',
    salary: '',
  });
  const [showFilter, setShowFilter] = useState(false);

  const handleAdd = async () => {
   await axios.post(API, {
  name: form.name,
  industry: form.industry,
  domain: form.domain,
  location: form.location,
  positions: Number(form.positions),
  salary: form.salary,
  addedDate: new Date().toISOString().split('T')[0],
});

const res = await axios.get(API);
setLocal(res.data);

    setForm({ name: '', industry: '', domain: [], location: '', positions: '', salary: '' });
    setOpen(false);
  };

  const startEdit = (c: Company) => {
    setEditing(c);
    setEditForm({
      name: c.name,
      industry: c.industry,
      domain: c.domain ? [...c.domain] : [],
      location: c.location,
      positions: String(c.positions),
      salary: c.salary,
    });
  };



const handleSaveEdit = async () => {
  if (!editing) return;

  if (!editing?._id) return;

  await axios.patch(`${API}/${editing._id}`, {
    name: editForm.name,
    industry: editForm.industry,
    domain: editForm.domain,
    location: editForm.location,
    positions: Number(editForm.positions),
    salary: editForm.salary,
  });

  const res = await axios.get(API);
  setLocal(res.data);

  setEditing(null);
  setEditForm({ name: '', industry: '', domain: [], location: '', positions: '', salary: '' });
};

  return (
    <div className="p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Companies</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4 mr-2" /> Add Company</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Company</DialogTitle>
            </DialogHeader>
              <div className="space-y-4 pt-2">
              <div><Label>Company Name</Label><Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="mt-1" /></div>
              <div>
                <Label>Industry</Label>
                <Input value={form.industry} onChange={e => setForm(f => ({ ...f, industry: e.target.value }))} className="mt-1" />
              </div>
              <div>
                <Label>Domain(s)</Label>
                <div className="mt-1 grid gap-2 max-h-44 overflow-auto border rounded-md p-2">
                  {['Data Science','Full Stack','Android','RPA','Digital Marketing','Cyber Security','DevOps','Cloud','AI/ML','QA/Testing'].map(d => {
                    const checked = (form.domain || []).includes(d);
                    return (
                      <label key={d} className="inline-flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => {
                            setForm(prev => {
                              const current = prev.domain || [];
                              if (e.target.checked) return { ...prev, domain: [...current, d] };
                              return { ...prev, domain: current.filter(x => x !== d) };
                            });
                          }}
                          className="form-checkbox"
                        />
                        <span className="text-muted-foreground">{d}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div><Label>Location</Label><Input value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="mt-1" /></div>
              <div><Label>Open Positions</Label><Input type="number" value={form.positions} onChange={e => setForm(f => ({ ...f, positions: e.target.value }))} className="mt-1" /></div>
              <div><Label>Salary Range</Label><Input value={form.salary} onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} placeholder="e.g. 4-6 LPA" className="mt-1" /></div>
              <Button onClick={handleAdd} className="w-full">Add Company</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-4 relative">
        <Label>Filter by Domain</Label>
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowFilter(s => !s)}
            className="px-3 py-2 bg-white border rounded-md shadow-sm text-sm"
          >
            {filterDomains.length === 0 ? 'Select domains' : `${filterDomains.length} selected`}
          </button>

          <Button variant="outline" size="sm" onClick={() => setFilterDomains([])}>Clear</Button>
        </div>

        {showFilter && (
          <div className="absolute z-20 mt-2 w-72 bg-white border rounded-md shadow-lg p-3">
            <div className="grid grid-cols-1 gap-2 max-h-44 overflow-auto">
              {['Data Science','Full Stack','Android','RPA','Digital Marketing','Cyber Security','DevOps','Cloud','AI/ML','QA/Testing'].map(d => (
                <label key={d} className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="form-checkbox"
                    checked={filterDomains.includes(d)}
                    onChange={(e) => {
                      if (e.target.checked) setFilterDomains(prev => [...prev, d]);
                      else setFilterDomains(prev => prev.filter(x => x !== d));
                    }}
                  />
                  <span className="text-muted-foreground">{d}</span>
                </label>
              ))}
            </div>
            <div className="mt-3 flex justify-end gap-2">
              <Button variant="ghost" size="sm" onClick={() => setShowFilter(false)}>Done</Button>
            </div>
          </div>
        )}
      </div>

      <div className="card-elevated">
        <table className="w-full text-sm table-zebra">
          <thead>
            <tr className="border-b bg-muted/30">
              <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Industry</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Domain</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Location</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Positions</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Salary</th>
              <th className="text-left p-3 font-medium text-muted-foreground">Added</th>
            </tr>
          </thead>
          <tbody>
            {companies
              .filter(c => {
                if (filterDomains.length === 0) return true;
                const doms = c.domain || [];
                return filterDomains.some(f => doms.includes(f));
              })
              .map(c => (
              <tr key={c._id}>
                <td className="p-3 text-foreground font-medium">{c.name}</td>
                <td className="p-3 text-muted-foreground">{c.industry}</td>
                <td className="p-3 text-muted-foreground">
                  {(c.domain || []).length === 0 ? '—' : (
                    <div className="flex gap-2 flex-wrap">
                      {(c.domain || []).map(d => (
                        <span key={d} className="text-xs px-2 py-1 bg-gray-50 rounded-full text-muted-foreground border border-gray-100">{d}</span>
                      ))}
                    </div>
                  )}
                </td>
                <td className="p-3 text-muted-foreground">{c.location}</td>
                <td className="p-3 text-foreground">{c.positions}</td>
                <td className="p-3 text-foreground">{c.salary}</td>
                <td className="p-3 text-muted-foreground">{c.addedDate}</td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => startEdit(c)} className="text-sm px-3 py-1 border rounded-md bg-white">Edit</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Edit dialog */}
      <Dialog open={!!editing} onOpenChange={(open) => { if (!open) setEditing(null); }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Company</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div><Label>Company Name</Label><Input value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} className="mt-1" /></div>
            <div><Label>Industry</Label><Input value={editForm.industry} onChange={e => setEditForm(f => ({ ...f, industry: e.target.value }))} className="mt-1" /></div>
            <div>
              <Label>Domain(s)</Label>
              <div className="mt-1 grid gap-2 max-h-44 overflow-auto border rounded-md p-2">
                {['Data Science','Full Stack','Android','RPA','Digital Marketing','Cyber Security','DevOps','Cloud','AI/ML','QA/Testing'].map(d => {
                  const checked = (editForm.domain || []).includes(d);
                  return (
                    <label key={d} className="inline-flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => {
                          setEditForm(prev => {
                            const current = prev.domain || [];
                            if (e.target.checked) return { ...prev, domain: [...current, d] };
                            return { ...prev, domain: current.filter(x => x !== d) };
                          });
                        }}
                        className="form-checkbox"
                      />
                      <span className="text-muted-foreground">{d}</span>
                    </label>
                  );
                })}
              </div>
            </div>
            <div><Label>Location</Label><Input value={editForm.location} onChange={e => setEditForm(f => ({ ...f, location: e.target.value }))} className="mt-1" /></div>
            <div><Label>Open Positions</Label><Input type="number" value={editForm.positions} onChange={e => setEditForm(f => ({ ...f, positions: e.target.value }))} className="mt-1" /></div>
            <div><Label>Salary Range</Label><Input value={editForm.salary} onChange={e => setEditForm(f => ({ ...f, salary: e.target.value }))} placeholder="e.g. 4-6 LPA" className="mt-1" /></div>
            <div className="flex gap-2">
              <Button onClick={handleSaveEdit}>Save</Button>
              <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
