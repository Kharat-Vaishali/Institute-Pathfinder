export interface Company {
  id: string;
  name: string;
  industry: string;
  domain?: string[];
  location: string;
  positions: number;
  salary: string;
  addedDate: string;
}

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  companyId: string;
  companyName: string;
  status: 'Applied' | 'Interview' | 'Selected' | 'Placed';
  appliedDate: string;
  salary?: string;
}

export interface Installment {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  dueDate: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  paidDate?: string;
  description: string;
}

export interface StudentDoc {
  id: string;
  studentId: string;
  studentName: string;
  fileName: string;
  type: string;
  uploadDate: string;
}

// Helper to get/set from localStorage
function getStore<T>(key: string, defaults: T[]): T[] {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaults));
  return defaults;
}

function setStore<T>(key: string, data: T[]) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Default seed data
const defaultCompanies: Company[] = [
  { id: 'c1', name: 'TechCorp Solutions', industry: 'IT', domain: ['Full Stack', 'DevOps'], location: 'Mumbai', positions: 5, salary: '4-6 LPA', addedDate: '2024-06-01' },
  { id: 'c2', name: 'DataWorks Inc', industry: 'Data Analytics', domain: ['Data Science', 'AI/ML'], location: 'Pune', positions: 3, salary: '5-8 LPA', addedDate: '2024-06-15' },
  { id: 'c3', name: 'CloudNine Systems', industry: 'Cloud Computing', domain: ['Cloud', 'DevOps'], location: 'Bangalore', positions: 4, salary: '6-10 LPA', addedDate: '2024-07-01' },
];

const defaultInstallments: Installment[] = [];
const defaultApplications: Application[] = [];
const defaultDocs: StudentDoc[] = [];

export function getCompanies(): Company[] { return getStore('ticrm_companies', defaultCompanies); }
export function setCompanies(data: Company[]) { setStore('ticrm_companies', data); }

export function getApplications(): Application[] { return getStore('ticrm_applications', defaultApplications); }
export function setApplications(data: Application[]) { setStore('ticrm_applications', data); }

export function getInstallments(): Installment[] { return getStore('ticrm_installments', defaultInstallments); }
export function setInstallments(data: Installment[]) { setStore('ticrm_installments', data); }

export function getDocuments(): StudentDoc[] { return getStore('ticrm_documents', defaultDocs); }
export function setDocuments(data: StudentDoc[]) { setStore('ticrm_documents', data); }
