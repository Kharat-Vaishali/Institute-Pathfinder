import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getCompanies, getApplications, setApplications, Application } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Building2, MapPin, Users, Banknote } from 'lucide-react';

export default function AvailableCompanies() {
  const { user } = useAuth();
  const [companies] = useState(() => getCompanies());
  const [applications, setLocal] = useState(() => getApplications());

  // Refresh applications list when admin changes applications
  useEffect(() => {
    const onAppsUpdated = () => setLocal(getApplications());
    window.addEventListener('applicationsUpdated', onAppsUpdated);
    return () => window.removeEventListener('applicationsUpdated', onAppsUpdated);
  }, []);

  const hasApplied = (companyId: string) =>
    applications.some(a => a.studentId === user?.id && a.companyId === companyId);

  const handleApply = (companyId: string) => {
    if (!user) return;
    if (user.status !== 'Placement') return; // only allow apply when student is in Placement
    const company = companies.find(c => c.id === companyId);
    if (!company) return;

    const newApp: Application = {
      id: `app-${Date.now()}`,
      studentId: user.id,
      studentName: user.name,
      companyId: company.id,
      companyName: company.name,
      status: 'Applied',
      appliedDate: new Date().toISOString().split('T')[0],
    };
    const updated = [...applications, newApp];
    setApplications(updated);
    setLocal(updated);
  };

  const visibleCompanies = (companies || []).filter(c => {
    // If user has selected domains, show only companies matching at least one domain
    if (user?.domains && user.domains.length > 0) {
      const doms = c.domain || [];
      return doms.some(d => user.domains!.includes(d));
    }
    // otherwise show all
    return true;
  });

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Available Companies</h1>

      {visibleCompanies.length === 0 ? (
        <div className="card-elevated p-5">
          <p className="text-sm text-muted-foreground">No companies available for your selected domain(s).</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCompanies.map(c => (
            <div key={c.id} className="card-elevated p-5 hover:shadow-lg">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-semibold">
                    {c.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{c.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1"><Building2 className="h-4 w-4" />{c.industry}</div>
                      <div className="flex items-center gap-1"><MapPin className="h-4 w-4" />{c.location}</div>
                    </div>
                    <div className="mt-2 flex gap-2 flex-wrap">
                      {(c.domain || []).map(d => (
                        <span key={d} className="text-xs px-2 py-1 bg-gray-50 rounded-full text-muted-foreground border border-gray-100">{d}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                    <Banknote className="h-4 w-4 mr-2" /> {c.salary}
                  </div>
                </div>
              </div>

              <div className="mt-4 text-sm mb-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" /> {c.positions} positions
                </div>
              </div>

              {hasApplied(c.id) ? (
                <Button variant="outline" disabled className="w-full">
                  Already Applied
                </Button>
              ) : user?.status !== 'Placement' ? (
                <Button variant="outline" disabled className="w-full" title="Student not eligible for placement yet">
                  Not eligible
                </Button>
              ) : (
                <Button onClick={() => handleApply(c.id)} className="w-full">
                  Apply Now
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
