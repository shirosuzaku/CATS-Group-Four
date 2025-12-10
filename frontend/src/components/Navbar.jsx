import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    localStorage.removeItem("ekub_token");
    nav("/login");
  };

  return (
    <nav className="nav">
      <Link to="/" className="brand">EKUB</Link>

      <div className="nav-right">
        {user ? (
          <>
            <Link to="/dashboard" className="nav-link">Dashboard</Link>
            <Link to="/ekub/join" className="nav-link">Join</Link>
            <Link to="/transactions" className="nav-link">Transactions</Link>
            <Link to="/profile" className="nav-link">Profile</Link>
            <button className="btn small" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/ekub/join" className="nav-link">Join</Link>
            <Link to="/login" className="nav-link">Login</Link>
            <Link to="/register" className="btn small">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
}
