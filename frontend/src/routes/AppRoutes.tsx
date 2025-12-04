import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Employees from "../pages/Employees";
import ProtectedRoute from "../components/ProtectedRoute";

const AppRoutes = () => {
  const token = localStorage.getItem("token"); 
  return (
    <Routes>
      {/* Default route */}
      <Route path="/" element={token ? <Navigate to="/dashboard" replace /> : <Login />} />

      {/* Auth routes */}
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/employees" element={<ProtectedRoute><Employees /></ProtectedRoute>} />

      {/* Fallback for unknown routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
