import { Routes, Route, Navigate } from "react-router-dom";

import Home from "@/pages/Home.jsx";
import Login from "@/pages/Login.jsx";
import Register from "@/pages/Register.jsx";
import Dashboard from "@/pages/Dashboard.jsx";
import CreateEkub from "@/pages/CreateEkub.jsx";
import JoinEkub from "@/pages/JoinEkub.jsx";
import EkubDetail from "@/pages/EkubDetail.jsx";
import Profile from "@/pages/Profile.jsx";
import Transactions from "@/pages/Transactions.jsx";
import Payment from "@/pages/Payment.jsx";
import Payout from "@/pages/Payout.jsx";

import { useAuth } from "@/context/AuthContext.jsx";

function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/dashboard"
        element={
          <Protected>
            <Dashboard />
          </Protected>
        }
      />

      <Route
        path="/ekub/create"
        element={
          <Protected>
            <CreateEkub />
          </Protected>
        }
      />

      <Route path="/ekub/join" element={<JoinEkub />} />
      <Route path="/ekub/:id" element={<EkubDetail />} />

      <Route
        path="/profile"
        element={
          <Protected>
            <Profile />
          </Protected>
        }
      />

      <Route
        path="/transactions"
        element={
          <Protected>
            <Transactions />
          </Protected>
        }
      />

      <Route
        path="/ekub/:id/payment"
        element={
          <Protected>
            <Payment />
          </Protected>
        }
      />

      <Route
        path="/ekub/:id/payout"
        element={
          <Protected>
            <Payout />
          </Protected>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
