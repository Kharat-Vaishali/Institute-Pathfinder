import { useState, useEffect } from 'react';
import axios from "axios";
const API = "http://localhost:5000/api/students";

export default function ActiveTraining() {
  type Student = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  course?: string;
  joinDate?: string;
  status?: string;
};

const [students, setStudents] = useState<Student[]>([]);

useEffect(() => {
  const loadStudents = async () => {
    try {
      const res = await axios.get(API);
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  loadStudents();
}, []);
  const training = students.filter(s => s.status === 'Training');

  return (
    <div className="p-6 max-w-7xl">
      <h1 className="text-2xl font-semibold text-foreground mb-6">Active Training</h1>
      <div className="card-elevated">
        {training.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">No active training students.</p>
        ) : (
          <table className="w-full text-sm table-zebra">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground">Name</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Email</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Phone</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Course</th>
                <th className="text-left p-3 font-medium text-muted-foreground">Joined</th>
              </tr>
            </thead>
            <tbody>
              {training.map(s => (
                <tr key={s._id}>
                  <td className="p-3 text-foreground font-medium">{s.name}</td>
                  <td className="p-3 text-muted-foreground">{s.email}</td>
                  <td className="p-3 text-muted-foreground">{s.phone}</td>
                  <td className="p-3 text-muted-foreground">{s.course || '—'}</td>
                  <td className="p-3 text-muted-foreground">{s.joinDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

