
// import { Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider } from "./AuthContext";
// import ProtectedRoute from "./Components/ProtectedRoute";

// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import ForgetPassword from "./Pages/ForgetPassword";
// import ForgetUsername from "./Pages/ForgetUsername";
// import Home from "./Pages/Home";

// import "./App.css";

// export default function App() {
//   return (
//     <AuthProvider>
//       <Routes>
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />

//         <Route
//           path="/forget-password"
//           element={<ForgetPassword />}
//         />

//         <Route
//           path="/forget-username"
//           element={<ForgetUsername />}
//         />

//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <Home />
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="*"
//           element={<Navigate to="/login" replace />}
//         />
//       </Routes>
//     </AuthProvider>
//   );
// }


// import { Navigate, Route, Routes } from "react-router-dom";
// import { useAuth } from "./context/AuthContext";
// import Site from "./Pages/Site";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import ForgetPassword from "./Pages/ForgetPassword";
// import CustomerDashboard from "./Pages/CustomerDashBoard";
// import OwnerDashboard from "./Pages/OwnerDashboard";
// import ProtectedRoute from "./Components/ProtectedRoute";

// export default function App() {
//   const { user, profile, loading } = useAuth();
//   if (loading) return <div className="screen-center">Loading PEN-INFLUENCE…</div>;
//   return <Routes>
//     <Route path="/" element={<Site />} />
//     <Route path="/login" element={user ? <Navigate to="/workspace" replace /> : <Login />} />
//     <Route path="/signup" element={user ? <Navigate to="/workspace" replace /> : <Signup />} />
//     <Route path="/forget-password" element={<ForgetPassword />} />
//     <Route path="/workspace" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
//     <Route path="/owner" element={<ProtectedRoute ownerOnly><OwnerDashboard /></ProtectedRoute>} />
//     <Route path="*" element={<Navigate to="/" replace />} />
//   </Routes>;
// }


// import { Navigate, Route, Routes } from "react-router-dom";

// import { useAuth } from "./context/AuthContext";

// import Site from "./Pages/Site";
// import Login from "./Pages/Login";
// import Signup from "./Pages/Signup";
// import ForgetPassword from "./Pages/ForgetPassword";
// import CustomerDashboard from "./Pages/CustomerDashBoard";
// import OwnerDashboard from "./Pages/OwnerDashboard";

// import ProtectedRoute from "./Components/ProtectedRoute";

// import "./App.css";

// function App() {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       {/* Public website */}
//       <Route path="/" element={<Site />} />

//       {/* Login */}
//       <Route
//         path="/login"
//         element={
//           user ? (
//             <Navigate to="/workspace" replace />
//           ) : (
//             <Login />
//           )
//         }
//       />

//       {/* Signup */}
//       <Route
//         path="/signup"
//         element={
//           user ? (
//             <Navigate to="/workspace" replace />
//           ) : (
//             <Signup />
//           )
//         }
//       />

//       {/* Password recovery */}
//       <Route
//         path="/forget-password"
//         element={<ForgetPassword />}
//       />

//       {/* Customer dashboard */}
//       <Route
//         path="/workspace"
//         element={
//           <ProtectedRoute>
//             <CustomerDashboard />
//           </ProtectedRoute>
//         }
//       />

//       {/* Owner dashboard */}
//       <Route
//         path="/owner"
//         element={
//           <ProtectedRoute ownerOnly>
//             <OwnerDashboard />
//           </ProtectedRoute>
//         }
//       />

//       {/* Unknown routes */}
//       <Route
//         path="*"
//         element={<Navigate to="/" replace />}
//       />
//     </Routes>
//   );
// }

// export default App;





import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Site from "./Pages/Site";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import ForgetPassword from "./Pages/ForgetPassword";
import ForgetUsername from "./pages/ForgetUsername";
import CustomerDashboard from "./Pages/CustomerDashBoard";
import OwnerDashboard from "./Pages/OwnerDashboard";
import ProtectedRoute from "./Components/ProtectedRoute";
import OwnerReviews from "./Pages/OwnerReview";
import "./App.css";

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading-screen">Loading PEN-INFLUENCE…</div>;
  return <Routes>
    <Route path="/" element={<Site />} />
    <Route path="/login" element={user ? <Navigate to="/workspace" replace /> : <Login />} />
    <Route path="/signup" element={user ? <Navigate to="/workspace" replace /> : <Signup />} />
    <Route path="/forget-password" element={<ForgetPassword />} />
    <Route path="/forget-username" element={<ForgetUsername />} />
    <Route path="/workspace" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
    <Route path="/owner" element={<ProtectedRoute ownerOnly><OwnerDashboard /></ProtectedRoute>} />
    <Route path="/owner/reviews" element={<OwnerReviews />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
