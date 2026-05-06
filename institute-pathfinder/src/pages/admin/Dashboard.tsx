import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, Building2, CreditCard, ClipboardList, UserPlus, Wallet } from 'lucide-react';
import { User } from '@/contexts/AuthContext';
// import { getApplications } from '@/data/mockData';
import { Legend } from 'recharts';
import {
  ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

export default function AdminDashboard() {

  const navigate = useNavigate();
  const [students, setStudents] = useState<User[]>([]);
  const [installments, setInstallments] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [applications, setApplications] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  
useEffect(() => {
  const load = async () => {
    try {
      // students
      const res = await fetch("http://localhost:5000/api/students");
      const data = await res.json();

      const formatted: User[] = data.map((s: any) => ({
        _id: s._id,
        name: s.name,
        email: s.email,
        phone: s.phone,
        role: "user",
        converted: true,
        course: s.course || "",
        domains: s.domains?.length ? s.domains : ["General"],
        joinDate: s.joinDate || new Date().toISOString(),
      }));

      setStudents(formatted);

      // 🔥 NEW — installments
      const instRes = await fetch("http://localhost:5000/api/installments");
      const instData = await instRes.json();
      setInstallments(instData);

      //companies
      const compRes = await fetch("http://localhost:5000/api/companies");
const compData = await compRes.json();
setCompanies(compData);

// applications
const appRes = await fetch("http://localhost:5000/api/applications");
const appData = await appRes.json();
setApplications(appData);

//inquiries
const inquiryRes = await fetch("http://localhost:5000/api/inquiries");
const inquiryData = await inquiryRes.json();
setInquiries(inquiryData);

    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  load();
}, []);

  //const companies = getCompanies();
  //const applications = getApplications();


  // const inquiriesCount = (JSON.parse(localStorage.getItem('ticrm_users') || '[]') as User[])
  //   .filter(u => !u.converted && u.role !== 'admin').length;
  const inquiriesCount = inquiries.length;

  const usersAll: User[] = students;

  const totalFees = installments.reduce((s, i) => s + (i.amount || 0), 0);
  const collectedFees = installments.filter(i => i.status === 'Paid').reduce((s, i) => s + (i.amount || 0), 0);
  const remainingFees = Math.max(0, totalFees - collectedFees);

  const fmt = (n: number) => `₹${n.toLocaleString('en-IN')}`;

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, route: '/admin/students', color: 'from-blue-500 to-indigo-500' },
    { label: 'Inquiries', value: inquiriesCount, icon: UserPlus, route: '/admin/inquiries', color: 'from-gray-400 to-gray-600' },
    { label: 'Companies', value: companies.length, icon: Building2, route: '/admin/companies', color: 'from-cyan-500 to-blue-500' },
    { label: 'Applications', value: applications.length, icon: ClipboardList, route: '/admin/placements', color: 'from-yellow-500 to-orange-500' },
    { label: 'Installments', value: installments.length, icon: CreditCard, route: '/admin/installments', color: 'from-green-500 to-emerald-500' },
    { label: 'Collected Fees', value: fmt(collectedFees), icon: Wallet, color: 'from-green-500 to-teal-500' },
    { label: 'Remaining Fees', value: fmt(remainingFees), icon: Wallet, color: 'from-red-500 to-pink-500' },
  ];

   // ---------- Prepare chart data ----------
  const monthKey = (d: string) => {
    const dt = new Date(d);
    if (Number.isNaN(dt.getTime())) return null;
    return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;
  };

const growthMap: Record<string, number> = {};
  usersAll.forEach(u => {
    if (!u.joinDate) return;
    const k = monthKey(u.joinDate);
    if (!k) return;
    growthMap[k] = (growthMap[k] || 0) + 1;
  });
  const growthData = Object.keys(growthMap).sort().map(k => ({
    month: k,
    students: growthMap[k]
  }));

   const feesStatus = {
    Paid: installments.filter(i => i.status === 'Paid').length,
    Pending: installments.filter(i => i.status === 'Pending').length,
    Overdue: installments.filter(i => i.status === 'Overdue').length,
  };


  const feesData = [
    { name: 'Paid', value: feesStatus.Paid, color: '#10B981' },
    { name: 'Pending', value: feesStatus.Pending, color: '#F59E0B' },
    { name: 'Overdue', value: feesStatus.Overdue, color: '#EF4444' },
  ];

  // const pipelineCounts: Record<string, number> = { Applied: 0, Interview: 0, Selected: 0, Placed: 0 };
  // applications.forEach(a => {
  //   pipelineCounts[a.status] = (pipelineCounts[a.status] || 0) + 1;
  // });

  const pipelineCounts: Record<string, number> = {
  Applied: 0,
  Interview: 0,
  Selected: 0,
  Placed: 0
};

applications.forEach((a: any) => {
  if (pipelineCounts[a.status] !== undefined) {
    pipelineCounts[a.status] += 1;
  }
});

  const pipelineData = Object.keys(pipelineCounts).map(k => ({
    name: k,
    count: pipelineCounts[k]
  }));

  // ✅ ADDED (Company Hiring Activity)
 const companyMap: Record<string, number> = {};

applications.forEach((a: any) => {
  if (a.companyName) {
    companyMap[a.companyName] = (companyMap[a.companyName] || 0) + 1;
  }
});
  const companyData = Object.keys(companyMap).map(k => ({
    company: k,
    count: companyMap[k]
  }));

  const courseMap: Record<string, number> = {};
  usersAll.forEach(u => {
    if (u.course) courseMap[u.course] = (courseMap[u.course] || 0) + 1;
  });

  const courseData = Object.keys(courseMap).map(k => ({
    course: k,
    count: courseMap[k]
  }));

  const domainMap: Record<string, number> = {};
  usersAll.forEach(u => {
    (u.domains || []).forEach(d => {
      domainMap[d] = (domainMap[d] || 0) + 1;
    });
  });

  const domainData = Object.keys(domainMap).map(k => ({
    name: k,
    value: domainMap[k]
  }));

  if (loading) {
    return <div className="p-6">Loading dashboard...</div>;
  }

  if (!students.length) {
  return <div className="p-6">No student data found</div>;
}
  return (
    <div className="p-6 max-w-8xl space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map(s => (
          <div
            key={s.label}
            onClick={() => s.route && navigate(s.route)}
            className={`p-5 rounded-2xl bg-gradient-to-r ${s.color} text-white shadow-lg cursor-pointer hover:scale-105 transition`}
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-80">{s.label}</p>
                <p className="text-3xl font-bold mt-1">{s.value}</p>
              </div>
              <s.icon className="h-10 w-10 opacity-90" />
            </div>
          </div>
        ))}
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-elevated p-4">
          <h3>Student Growth</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <RTooltip />
              <Line type="monotone" dataKey="students" stroke="#2563EB" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card-elevated p-4">
          <h3>Fees Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            {/* <PieChart>
              <Pie data={feesData} dataKey="value">
                {feesData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            </PieChart> */}
            <PieChart>
  <Pie
    data={feesData}
    dataKey="value"
    nameKey="name"
    outerRadius={100}
    label
  >
    {feesData.map((e, i) => (
      <Cell key={i} fill={e.color} />
    ))}
  </Pie>

  <RTooltip />
  <Legend />
</PieChart>
          </ResponsiveContainer>
        </div>
      </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

  {/* Placement Pipeline */}
  <div className="card-elevated p-4">
    <h3>Placement Pipeline</h3>
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={pipelineData} barSize={40}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <RTooltip />
        <Bar dataKey="count" fill="#3B82F6" radius={[8,8,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>

  {/* Company Hiring Activity */}
  <div className="card-elevated p-4">
    <h3>Company Hiring Activity</h3>
    {!companyData.length ? (
      <p className="text-sm text-muted-foreground">No Data Available</p>
    ) : (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={companyData} barSize={40}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="company" />
          <YAxis />
          <RTooltip />
          <Bar dataKey="count" fill="#10B981" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    )}
  </div>

</div>

      {/* Row 4 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-elevated p-4">
          <h3>Course Enrollement Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={courseData}>
              <XAxis dataKey="course" />
              <YAxis />
              <Bar dataKey="count" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card-elevated p-4">
          <h3>Domain Interest</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={domainData} dataKey="value" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

