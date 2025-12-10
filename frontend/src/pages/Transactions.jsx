import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext.jsx";
import { mockApi } from "@/services/mockData.js";
import GlassPanel from "@/components/GlassPanel.jsx";

export default function Transactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all"); // all, contribution, payout

  useEffect(() => {
    if (!user) return;

    const loadTransactions = async () => {
      setLoading(true);
      try {
        const userTransactions = await mockApi.getUserTransactions(user.id);
        // Sort by date, newest first
        userTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
        setTransactions(userTransactions);
      } catch (error) {
        console.error("Error loading transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    loadTransactions();
  }, [user]);

  const filteredTransactions =
    filter === "all"
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const totalContributions = transactions
    .filter((t) => t.type === "contribution")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPayouts = transactions
    .filter((t) => t.type === "payout")
    .reduce((sum, t) => sum + t.amount, 0);

  if (loading) {
    return (
      <div className="page center">
        <p className="muted">Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Transactions</h1>
      <p className="muted">View all your contributions and payouts</p>

      {/* Summary Cards */}
      <div className="cards" style={{ marginTop: "24px", marginBottom: "24px" }}>
        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Total Contributions
          </h3>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "#ff6b6b" }}>
            {totalContributions.toLocaleString()} ETB
          </p>
        </GlassPanel>

        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Total Payouts
          </h3>
          <p style={{ margin: 0, fontSize: "32px", fontWeight: "bold", color: "#4caf50" }}>
            {totalPayouts.toLocaleString()} ETB
          </p>
        </GlassPanel>

        <GlassPanel>
          <h3 style={{ margin: "0 0 8px 0", fontSize: "14px", color: "var(--muted)" }}>
            Net Balance
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: "32px",
              fontWeight: "bold",
              color: totalPayouts - totalContributions >= 0 ? "#4caf50" : "#ff6b6b",
            }}
          >
            {(totalPayouts - totalContributions).toLocaleString()} ETB
          </p>
        </GlassPanel>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "8px" }}>
        <button
          className={`btn small ${filter === "all" ? "" : "ghost"}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`btn small ${filter === "contribution" ? "" : "ghost"}`}
          onClick={() => setFilter("contribution")}
        >
          Contributions
        </button>
        <button
          className={`btn small ${filter === "payout" ? "" : "ghost"}`}
          onClick={() => setFilter("payout")}
        >
          Payouts
        </button>
      </div>

      {/* Transactions List */}
      {filteredTransactions.length === 0 ? (
        <GlassPanel>
          <p className="muted" style={{ textAlign: "center", padding: "40px" }}>
            No transactions found
          </p>
        </GlassPanel>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filteredTransactions.map((transaction) => (
            <GlassPanel key={transaction._id}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                    <h3 style={{ margin: 0, fontSize: "16px" }}>{transaction.ekubName}</h3>
                    <span
                      className="badge"
                      style={{
                        background:
                          transaction.type === "contribution"
                            ? "rgba(255, 107, 107, 0.2)"
                            : "rgba(76, 175, 80, 0.2)",
                        color: transaction.type === "contribution" ? "#ff6b6b" : "#4caf50",
                        textTransform: "capitalize",
                      }}
                    >
                      {transaction.type}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "14px", color: "var(--muted)" }}>
                    {new Date(transaction.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "20px",
                      fontWeight: "bold",
                      color: transaction.type === "contribution" ? "#ff6b6b" : "#4caf50",
                    }}
                  >
                    {transaction.type === "contribution" ? "-" : "+"}
                    {transaction.amount.toLocaleString()} ETB
                  </p>
                  <p
                    style={{
                      margin: "4px 0 0 0",
                      fontSize: "12px",
                      color: "var(--muted)",
                    }}
                  >
                    {transaction.status}
                  </p>
                </div>
              </div>
            </GlassPanel>
          ))}
        </div>
      )}
    </div>
  );
}