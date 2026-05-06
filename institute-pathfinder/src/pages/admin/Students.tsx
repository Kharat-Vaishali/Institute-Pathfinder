import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
} from "@/components/ui/alert-dialog";

type Student = {
  _id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  status: "Training" | "Placement";
  joinDate: string;
};

export default function AdminStudents() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [lastDeleted, setLastDeleted] = useState<Student | null>(null);

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/api/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAddStudent = async () => {
    if (!form.name || !form.email) return;

    await fetch("http://localhost:5000/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    fetchStudents();
    setForm({ name: "", email: "", phone: "", course: "" });

    toast.success("Student added successfully");
  };

  const updateStudentStatus = async (
    id: string,
    status: "Training" | "Placement",
  ) => {
    await fetch(`http://localhost:5000/api/students/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    fetchStudents();
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    const student = students.find((s) => s._id === deleteId);
    if (student) setLastDeleted(student);

    setLoadingId(deleteId);

    await fetch(`http://localhost:5000/api/students/${deleteId}`, {
      method: "DELETE",
    });

    setDeleteId(null);
    setLoadingId(null);
    fetchStudents();

    toast.success("Student deleted", {
      action: {
        label: "Undo",
        onClick: async () => {
          if (!student) return;

          await fetch("http://localhost:5000/api/students", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student),
          });

          fetchStudents();
          toast.success("Undo successful");
        },
      },
    });
  };

  return (
    <div className="p-6 max-w-7xl">
      <h1 className="text-2xl font-semibold mb-6">Students</h1>

      {/* ✅ PROFESSIONAL INLINE FORM */}
      <div className="mb-6 flex flex-wrap gap-3 items-center">
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-[200px]"
        />
        <Input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-[220px]"
        />
        <Input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-[180px]"
        />
        <Input
          placeholder="Course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          className="w-[180px]"
        />
        <Button onClick={handleAddStudent} className="h-10">
          Add
        </Button>
      </div>

      {/* Filter */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <Button onClick={() => setStatusFilter("All")}>All</Button>
        <Button onClick={() => setStatusFilter("Training")}>Training</Button>
        <Button onClick={() => setStatusFilter("Placement")}>Placement</Button>
      </div>

      {/* Search */}
      <Input
        placeholder="Search by name, email, phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />

      {/* Table */}
      <div className="card-elevated overflow-x-auto">
        {students.length === 0 ? (
          <p className="p-5 text-sm text-muted-foreground">
            No students registered yet.
          </p>
        ) : (
          <table className="w-full text-sm min-w-[800px]">
            <thead>
              <tr className="border-b bg-muted/30">
                <th className="text-left p-3">Name</th>
                <th className="text-left p-3">Email</th>
                <th className="text-left p-3">Phone</th>
                <th className="text-left p-3">Course</th>
                <th className="text-left p-3">Joined</th>
                <th className="text-left p-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {students
                .filter(
                  (s) =>
                    (statusFilter === "All" || s.status === statusFilter) &&
                    (s.name.toLowerCase().includes(search.toLowerCase()) ||
                      s.email.toLowerCase().includes(search.toLowerCase()) ||
                      s.phone.includes(search)),
                )
                .map((s) => (
                  <tr
                    key={s._id}
                    className="border-b hover:bg-muted/50 transition-colors"
                  >
                    <td className="p-3">{s.name}</td>
                    <td className="p-3">{s.email}</td>
                    <td className="p-3">{s.phone}</td>
                    <td className="p-3">{s.course}</td>
                    <td className="p-3">{s.joinDate}</td>
                    <td className="p-3 flex gap-2">
                      <select
                        value={s.status}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          updateStudentStatus(s._id, e.target.value as any)
                        }
                        className="border rounded px-2 py-1"
                      >
                        <option value="Training">Training</option>
                        <option value="Placement">Placement</option>
                      </select>

                      <Button
                        variant="destructive"
                        disabled={loadingId === s._id}
                        onClick={() => setDeleteId(s._id)}
                      >
                        {loadingId === s._id ? "Deleting..." : "Delete"}
                      </Button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Modal */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Student?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Popup */}
      <Dialog
        open={!!selectedStudent}
        onOpenChange={() => setSelectedStudent(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Student Details</DialogTitle>
          </DialogHeader>
          {selectedStudent && <p>{selectedStudent.name}</p>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
