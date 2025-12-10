import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi } from "@/services/mockData.js";
import EkubCard from "@/components/EkubCard.jsx";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [ekubs, setEkubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEkubs: 0,
    totalContributions: 0,
    totalPayouts: 0,
  });

  useEffect(() => {
    if (!user) return;

    const loadDashboard = async () => {
      setLoading(true);
      try {
        const userEkubs = await mockApi.getUserEkubs(user.id);
        setEkubs(userEkubs);

        // Calculate stats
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
        console.error("Error loading dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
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
      <div style={{ marginBottom: "24px" }}>
        <h1>Welcome back, {user?.name || "User"}!</h1>
        <p className="muted">Manage your Ekubs and track your contributions</p>
      </div>

      {/* Stats Cards */}
      <div className="cards" style={{ marginBottom: "24px" }}>
        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Active Ekubs
          </h3>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "var(--accent)" }}>
            {stats.totalEkubs}
          </p>
        </GlassPanel>

        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Total Contributions
          </h3>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "var(--accent)" }}>
            {stats.totalContributions.toLocaleString()} ETB
          </p>
        </GlassPanel>

        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Total Payouts
          </h3>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "var(--accent)" }}>
            {stats.totalPayouts.toLocaleString()} ETB
          </p>
        </GlassPanel>
      </div>

      {/* My Ekubs */}
      <section style={{ marginBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h2>My Ekubs</h2>
          <Link to="/ekub/create" className="btn">
            Create Ekub
          </Link>
        </div>

        {ekubs.length === 0 ? (
          <GlassPanel>
            <p className="muted" style={{ textAlign: "center", padding: "40px" }}>
              You haven't joined any Ekubs yet.{" "}
              <Link to="/ekub/join" style={{ color: "var(--accent)" }}>
                Join one
              </Link>{" "}
              or{" "}
              <Link to="/ekub/create" style={{ color: "var(--accent)" }}>
                create your own
              </Link>
              .
            </p>
          </GlassPanel>
        ) : (
          <div className="cards">
            {ekubs.map((ekub) => {
              const currentRecipientId = ekub.rotationOrder[ekub.currentRotation];
              const isMyTurn = currentRecipientId === user.id;
              const hasReceived = ekub.members.find((m) => m.userId === user.id)?.hasReceived || false;
              const needsPayment = !isMyTurn && !hasReceived;

              return (
                <GlassPanel key={ekub._id} className="ekub-card">
                  <div className="ekub-card-header">
                    <h3>{ekub.name}</h3>
                    <span className="badge">{ekub.frequency}</span>
                  </div>

                  <p className="muted">{ekub.description}</p>

                  <div style={{ marginTop: "12px", marginBottom: "12px", fontSize: "14px" }}>
                    <p style={{ margin: "4px 0", color: "var(--muted)" }}>
                      Contribution: <strong>{ekub.contributionAmount.toLocaleString()} ETB</strong>
                    </p>
                    {isMyTurn && !hasReceived && (
                      <p style={{ margin: "4px 0", color: "#4caf50", fontWeight: "bold" }}>
                        🎉 It's your turn to receive payout!
                      </p>
                    )}
                    {needsPayment && (
                      <p style={{ margin: "4px 0", color: "#ff6b6b", fontWeight: "bold" }}>
                        ⚠️ Payment due
                      </p>
                    )}
                  </div>

                  <div className="ekub-card-footer" style={{ display: "flex", gap: "8px" }}>
                    <Link to={`/ekub/${ekub._id}`} className="btn small ghost">
                      View Details
                    </Link>
                    {isMyTurn && !hasReceived && (
                      <Link to={`/ekub/${ekub._id}/payout`} className="btn small" style={{ background: "linear-gradient(180deg, #4caf50, #388e3c)", color: "#fff" }}>
                        Receive Payout
                      </Link>
                    )}
                    {needsPayment && (
                      <Link to={`/ekub/${ekub._id}/payment`} className="btn small">
                        Pay Now
                      </Link>
                    )}
                  </div>
                </GlassPanel>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <h2>Quick Actions</h2>
        <div className="cards">
          <Link to="/ekub/create" style={{ textDecoration: "none" }}>
            <GlassPanel style={{ cursor: "pointer", transition: "transform 0.2s" }}>
              <h3>Create New Ekub</h3>
              <p className="muted">Start a new rotating savings group</p>
            </GlassPanel>
          </Link>

          <Link to="/ekub/join" style={{ textDecoration: "none" }}>
            <GlassPanel style={{ cursor: "pointer", transition: "transform 0.2s" }}>
              <h3>Join Ekub</h3>
              <p className="muted">Browse available Ekubs to join</p>
            </GlassPanel>
          </Link>

          <Link to="/transactions" style={{ textDecoration: "none" }}>
            <GlassPanel style={{ cursor: "pointer", transition: "transform 0.2s" }}>
              <h3>View Transactions</h3>
              <p className="muted">See all your contributions and payouts</p>
            </GlassPanel>
          </Link>
        </div>
      </section>
    </div>
  );
}