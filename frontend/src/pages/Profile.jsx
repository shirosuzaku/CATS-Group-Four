import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Profile() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalEkubs: 0,
    totalContributions: 0,
    totalPayouts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const loadProfile = async () => {
      setLoading(true);
      try {
        const userEkubs = await mockApi.getUserEkubs(user.id);
        const transactions = await mockApi.getUserTransactions(user.id);

        const contributions = transactions
          .filter((t) => t.type === "contribution")
          .reduce((sum, t) => sum + t.amount, 0);
        const payouts = transactions
          .filter((t) => t.type === "payout")
          .reduce((sum, t) => sum + t.amount, 0);

        setStats({
          totalEkubs: userEkubs.length,
          totalContributions: contributions,
          totalPayouts: payouts,
        });
      } catch (error) {
        console.error("Error loading profile:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user]);

  if (loading) {
    return (
      <div className="page center">
        <p className="muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h1>My Profile</h1>
        <p className="muted">Manage your account information</p>

        <GlassPanel style={{ marginTop: "24px" }}>
          <h2 style={{ marginTop: 0 }}>Account Information</h2>
          <div style={{ display: "grid", gap: "16px" }}>
            <div>
              <label>Full Name</label>
              <input
                type="text"
                value={user?.name || ""}
                readOnly
                style={{ background: "rgba(255,255,255,0.02)" }}
              />
            </div>

            <div>
              <label>Email</label>
              <input
                type="email"
                value={user?.email || ""}
                readOnly
                style={{ background: "rgba(255,255,255,0.02)" }}
              />
            </div>

            <div>
              <label>Phone</label>
              <input
                type="tel"
                value={user?.phone || ""}
                readOnly
                style={{ background: "rgba(255,255,255,0.02)" }}
              />
            </div>
          </div>

          <p className="muted" style={{ marginTop: "20px", fontSize: "12px" }}>
            Note: Profile editing is not available in demo mode
          </p>
        </GlassPanel>

        <GlassPanel style={{ marginTop: "20px" }}>
          <h2 style={{ marginTop: 0 }}>Statistics</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px" }}>
            <div>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>Active Ekubs</p>
              <p style={{ margin: "8px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "var(--accent)" }}>
                {stats.totalEkubs}
              </p>
            </div>

            <div>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>Total Contributed</p>
              <p style={{ margin: "8px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "#ff6b6b" }}>
                {stats.totalContributions.toLocaleString()}
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "var(--muted)" }}>ETB</p>
            </div>

            <div>
              <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>Total Received</p>
              <p style={{ margin: "8px 0 0 0", fontSize: "28px", fontWeight: "bold", color: "#4caf50" }}>
                {stats.totalPayouts.toLocaleString()}
              </p>
              <p style={{ margin: 0, fontSize: "12px", color: "var(--muted)" }}>ETB</p>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}