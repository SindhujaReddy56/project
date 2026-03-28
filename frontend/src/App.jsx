import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import Login from "./components/Login";
import Register from "./components/Register";
import Glasses from "./components/Glasses";
import TryOn from "./components/TryOn";
import Cart from "./components/Cart";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import AdminProducts from "./components/admin/AdminProducts";
import ProtectedRoute from "./components/ProtectedRoute"; 

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes — anyone can visit */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* User routes — must be logged in */}
        <Route path="/glasses" element={
          <ProtectedRoute><Glasses /></ProtectedRoute>
        } />
        <Route path="/tryon" element={
          <ProtectedRoute><TryOn /></ProtectedRoute>
        } />
        <Route path="/cart" element={
          <ProtectedRoute><Cart /></ProtectedRoute>
        } />

        {/* Admin routes — must be logged in AND be an admin */}
        <Route path="/admin-products" element={
          <ProtectedRoute adminOnly={true}><AdminProducts /></ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;