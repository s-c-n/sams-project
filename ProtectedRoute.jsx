// import { Navigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function ProtectedRoute({ children }) {
//   const { user, loading } = useAuth();

//   if (loading) {
//     return <h2>Loading...</h2>;
//   }

//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   return children;
// }

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, ownerOnly = false }) {
  const { user, profile, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading PEN-INFLUENCE…</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (ownerOnly && profile?.role !== "owner") return <Navigate to="/workspace" replace />;
  return children;
}
