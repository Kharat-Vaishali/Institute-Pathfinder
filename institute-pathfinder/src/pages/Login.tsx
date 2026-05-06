import { useState } from "react";
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ FIXED
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const res = await login(email, password); // ✅ await added

    if (res.ok) {
      const user = JSON.parse(localStorage.getItem("ticrm_user") || "{}");

     // navigate(user.role === "admin" ? "/admin" : "/dashboard");
    //  navigate("/admin");
    navigate(user.role === "admin" ? "/admin" : "/dashboard");
      return;
    }

    const msg = res.error || "Unable to sign in.";
    setError(msg);

    if (
  msg.toLowerCase().includes("pending") ||
  msg.toLowerCase().includes("approval")
) {
      toast.message("Waiting for admin approval");
      // navigate("/pending", { replace: true, state: { email } as any });
      navigate("/account-pending", {
  replace: true,
  state: { email }
});
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r ">
      <div className="w-[900px] h-[520px] relative rounded-[40px] overflow-hidden shadow-2xl bg-white/60 backdrop-blur-xl flex">

        {/* LOGIN FORM */}
        <div className="w-1/2 flex flex-col justify-center px-12 z-10">
          <h2 className="text-3xl font-bold mb-4">Sign in</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="rounded-full bg-white/60 backdrop-blur-md border-0 focus:ring-2 focus:ring-blue-400"
            />

            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="rounded-full bg-white/60 backdrop-blur-md border-0 focus:ring-2 focus:ring-blue-400"
            />

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <Button className="w-full rounded-full bg-blue-500 hover:bg-blue-600">
              {isSubmitting ? "Signing in…" : "SIGN IN"}
            </Button>
          </form>

          <div className="mt-6 p-3 rounded-md bg-white/50 backdrop-blur text-xs text-gray-600">
            <p className="font-medium mb-1">Demo Credentials:</p>
            <p>Admin: admin@ticrm.com / any password</p>
            <p>User: Register a new account</p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <motion.div
          layoutId="auth-panel"
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-blue-500 to-cyan-500 text-white flex flex-col justify-center items-center text-center px-10 rounded-l-[100px]"
        >
          <h2 className="text-3xl font-bold mb-3">
            Create,
            <br />
            Account!
          </h2>
          <p className="text-sm mb-6 opacity-80">
            Sign up if you still don't have an account ...
          </p>

          <button
            onClick={() => navigate("/register")}
            className="border px-6 py-2 rounded-full hover:bg-white hover:text-blue-500 transition"
          >
            SIGN UP
          </button>
        </motion.div>
      </div>
    </div>
  );
}

