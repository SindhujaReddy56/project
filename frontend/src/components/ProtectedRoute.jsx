import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, adminOnly = false }) {
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  // Not logged in → send to login
  if (!userId) {
    return <Navigate to="/login" replace />;
  }

  // Admin-only page but user is not admin → send to glasses
  if (adminOnly && role !== "admin") {
    return <Navigate to="/glasses" replace />;
  }

  return children;
}

export default ProtectedRoute;