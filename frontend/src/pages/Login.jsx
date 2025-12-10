import { useState } from "react";
import { useNavigate } from "react-router-dom";
import GlassPanel from "@/components/GlassPanel.jsx";
import { useAuth } from "@/context/AuthContext.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = e => {
    e.preventDefault();

    const mock = {
      user: { id: "1", email, name: "User" },
      token: "fake-token",
    };

    login(mock.user);
    localStorage.setItem("ekub_token", mock.token);

    nav("/dashboard");
  };

  return (
    <div className="page center">
      <GlassPanel className="auth-panel">
        <h2>Sign in</h2>
        <form onSubmit={submit}>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />

          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />

          <button className="btn" style={{ marginTop: "12px" }}>
            Login
          </button>
        </form>
      </GlassPanel>
    </div>
  );
}
