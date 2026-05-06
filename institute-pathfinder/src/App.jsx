import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import AccountPending from "./pages/AccountPending"
// Layout
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";


// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/Students";
import AdminInstallments from "./pages/admin/Installments";
import AdminTraining from "./pages/admin/ActiveTraining";
import AdminApplications from "./pages/admin/Applications"
import AdminPlacements from "./pages/admin/Placements";
import AdminCompanies from "./pages/admin/Companies";
import AdminInquiries from "./pages/admin/Inquiries";

// User pages
import UserProfile from "./pages/user/UserProfile";
import UserResume from "./pages/user/UserResume";
import UserInstallments from "./pages/user/UserInstallments";
import UserApplications from "./pages/user/UserApplications";
import AvailableCompanies from "./pages/user/AvailableCompanies";

const queryClient = new QueryClient();

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Default */}
      <Route path="/" element={<Navigate to="/admin" replace />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
        <Route path="/account-pending" element={<AccountPending />} />
      {/* ✅ ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="students" element={<AdminStudents />} />
        <Route path="installments" element={<AdminInstallments />} />
        <Route path="training" element={<AdminTraining />} />
        <Route path="applications" element={<AdminApplications />} />
        <Route path="placements" element={<AdminPlacements />} />
        <Route path="companies" element={<AdminCompanies />} />
        <Route path="inquiries" element={<AdminInquiries />} />
        
      </Route>

         {/* User routes */}
      <Route path="/dashboard" element={<ProtectedRoute role="user"><UserLayout /></ProtectedRoute>}>
        <Route index element={<UserProfile />} />
        <Route path="resume" element={<UserResume />} />
        <Route path="installments" element={<UserInstallments />} />
        <Route path="applications" element={<UserApplications />} />
        <Route path="companies" element={<AvailableCompanies />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}