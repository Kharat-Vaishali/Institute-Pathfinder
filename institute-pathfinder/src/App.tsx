// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";//Api Data Handling
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";//Page  Navigation
// import { AuthProvider, useAuth } from "@/contexts/AuthContext";//Authentication
// import React from 'react'
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import AdminLayout from "./layouts/AdminLayout";
// import UserLayout from "./layouts/UserLayout";
// import NotFound from "./pages/NotFound";

// // Admin pages
// import AdminDashboard from "./pages/admin/Dashboard";
// import AdminStudents from "./pages/admin/Students";
// import AdminInstallments from "./pages/admin/Installments";
// import AdminPlacements from "./pages/admin/Placements";
// import AdminCompanies from "./pages/admin/Companies";
// import AdminTraining from "./pages/admin/ActiveTraining";

// // User pages
// import UserProfile from "./pages/user/UserProfile";
// import UserResume from "./pages/user/UserResume";
// import UserInstallments from "./pages/user/UserInstallments";
// import UserApplications from "./pages/user/UserApplications";
// import AvailableCompanies from "./pages/user/AvailableCompanies";

// const queryClient = new QueryClient(); //data manager for API calls it helps to store data aAvoid repeated API calls Refetch/update data automatically

// function ProtectedRoute({ children, role }: { children: React.ReactNode; role?: 'admin' | 'user' }) { //what you wrap inside component and reactNode means anything React can render
//   const { user, isAuthenticated } = useAuth();
//   if (!isAuthenticated) return <Navigate to="/login" replace />;
//   if (role && user?.role !== role) return <Navigate to={user?.role === 'admin' ? '/admin' : '/dashboard'} replace />;
//   return <>{children}</>;
// }



// function PublicRoute({ children }: { children: React.ReactNode }) {
//   const { isAuthenticated } = useAuth();

//   if (isAuthenticated) {
//     return <Navigate to="/admin" replace />;
//   }

//   return <>{children}</>;
// }
// function AppRoutes() {
//   return (
//     <Routes>
//       <Route path="/" element={<Navigate to="/login" replace />} />
//       <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
//       <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

//       {/* Admin routes */}
//       <Route path="/admin" element={<AdminLayout />}>
//         <Route index element={<AdminDashboard />} />
//         <Route path="students" element={<AdminStudents />} />
//         <Route path="installments" element={<AdminInstallments />} />
//         <Route path="placements" element={<AdminPlacements />} />
//         <Route path="training" element={<AdminTraining />} />
//         <Route path="companies" element={<AdminCompanies />} />
//       </Route>

//       {/* User routes */}
//       <Route path="/dashboard" element={<ProtectedRoute role="user"><UserLayout /></ProtectedRoute>}>
//         <Route index element={<UserProfile />} />
//         <Route path="resume" element={<UserResume />} />
//         <Route path="installments" element={<UserInstallments />} />
//         <Route path="applications" element={<UserApplications />} />
//         <Route path="companies" element={<AvailableCompanies />} />
//       </Route>

//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// const App = () => (
//   <QueryClientProvider client={queryClient}> /////This makes queryClient available in full app
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <AuthProvider>
//           <AppRoutes />
//         </AuthProvider>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


//   //  <Route path="/admin" element={<ProtectedRoute role="admin"><AdminLayout /></ProtectedRoute>}></Route>