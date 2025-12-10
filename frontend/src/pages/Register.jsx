import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GlassPanel from "@/components/GlassPanel.jsx";
import { useAuth } from "@/context/AuthContext.jsx";

export default function Register() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Mock registration - create user object
    const newUser = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
    };

    login(newUser);
    localStorage.setItem("ekub_token", "fake-token");

    nav("/dashboard");
  };

  return (
    <div className="page center">
      <GlassPanel className="auth-panel">
        <h2>Create Account</h2>
        {error && <p style={{ color: "#ff6b6b", fontSize: "14px", marginBottom: "12px" }}>{error}</p>}
        <form onSubmit={submit}>
          <label>Full Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Phone</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+251911234567"
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button className="btn" style={{ marginTop: "12px", width: "100%" }}>
            Sign Up
          </button>
        </form>
      </GlassPanel>
    </div>
  );
}