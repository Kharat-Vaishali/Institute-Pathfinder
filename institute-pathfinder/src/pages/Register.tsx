import { useState } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    password: '',
    domains: []
  });

  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  // ✅ FIXED: direct state update (no bug now)
  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ✅ FIXED: async + await
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.phone || !form.course || !form.password) {
  setError("All fields are required");
  return;
}

    console.log("FORM DATA:", form); // debug

//  const result = await register(form as any);
const payload = {
  name: form.name,
  email: form.email,
  phone: form.phone,
  domains: form.course ? [form.course] : []
};

const result = await register(payload as any);

if (result === true) {
  toast.message('Your account is under review.');
  navigate('/login');
} else {
  setError(result); // 👈 show real backend message
}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r ">

      <div className="w-[900px] h-[550px] relative rounded-[40px] overflow-hidden shadow-2xl bg-white/60 backdrop-blur-xl flex">

        {/* LEFT PANEL */}
        <motion.div
          layoutId="auth-panel"
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex flex-col justify-center items-center text-center px-10 rounded-r-[100px]"
        >
          <h2 className="text-3xl font-bold mb-3">Welcome Back!</h2>
          <p className="text-sm mb-6 opacity-80">Already have an account?</p>

          <button
            onClick={() => navigate('/login')}
            className="border px-6 py-2 rounded-full hover:bg-white hover:text-blue-500 transition"
          >
            SIGN IN
          </button>
        </motion.div>

        {/* FORM */}
        <div className="w-1/2 ml-auto flex flex-col justify-center px-10 z-10">
          <h2 className="text-3xl font-bold mb-4">Register</h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-3">

            <Input
              name="name" required
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="rounded-full bg-white/60 backdrop-blur border-0 focus:ring-2 focus:ring-blue-400"
            />

            <Input
              name="email" required
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="rounded-full bg-white/60 backdrop-blur border-0 focus:ring-2 focus:ring-blue-400"
            />

            <Input
              name="phone" required
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              className="rounded-full bg-white/60 backdrop-blur border-0 focus:ring-2 focus:ring-blue-400"
            />

            <select
              name="course" required
              value={form.course}
              onChange={handleChange}
              className="w-full rounded-full bg-white/60 backdrop-blur px-4 py-2 text-sm focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Course</option>
              <option>Full Stack </option>
              <option>Data Science</option>
              <option>Cyber Security</option>
              <option>AI/ML</option>
            </select>

            <Input
              name="password" required
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="rounded-full bg-white/60 backdrop-blur border-0 focus:ring-2 focus:ring-blue-400"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button type ='submit' className="w-full rounded-full bg-blue-500 hover:bg-blue-600">
              CREATE ACCOUNT
            </Button>
          </form>
        </div>

      </div>
    </div>
  );
}